import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

// Helper to initialize table and get SQL client
function getDb() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return null;
  }
  return neon(databaseUrl);
}

async function ensureTable(sql: any) {
  await sql`
    CREATE TABLE IF NOT EXISTS rusper_stats (
      id VARCHAR(32) PRIMARY KEY,
      likes BIGINT NOT NULL DEFAULT 0,
      visits BIGINT NOT NULL DEFAULT 0,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;
  await sql`
    INSERT INTO rusper_stats (id, likes, visits)
    VALUES ('global', 0, 0)
    ON CONFLICT (id) DO NOTHING;
  `;
}

// GET /api/stats - Fetch current likes and visits count
export async function GET() {
  try {
    const sql = getDb();
    if (!sql) {
      return NextResponse.json({ likes: 0, visits: 0, mock: true });
    }

    await ensureTable(sql);

    const rows = await sql`
      SELECT likes, visits FROM rusper_stats WHERE id = 'global' LIMIT 1;
    `;

    if (rows.length === 0) {
      return NextResponse.json({ likes: 0, visits: 0 });
    }

    return NextResponse.json({
      likes: Number(rows[0].likes) || 0,
      visits: Number(rows[0].visits) || 0,
    });
  } catch (error: any) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch stats", likes: 0, visits: 0 },
      { status: 500 }
    );
  }
}

// POST /api/stats - Increment visits or like/unlike
export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { action, increment } = body;

    const sql = getDb();
    if (!sql) {
      return NextResponse.json({ likes: 0, visits: 0, mock: true });
    }

    await ensureTable(sql);

    if (action === "visit") {
      const updated = await sql`
        UPDATE rusper_stats
        SET visits = visits + 1, updated_at = CURRENT_TIMESTAMP
        WHERE id = 'global'
        RETURNING likes, visits;
      `;
      return NextResponse.json({
        likes: Number(updated[0]?.likes || 0),
        visits: Number(updated[0]?.visits || 0),
      });
    }

    if (action === "like") {
      const delta = increment === -1 ? -1 : 1;
      const updated = await sql`
        UPDATE rusper_stats
        SET likes = GREATEST(0, likes + ${delta}), updated_at = CURRENT_TIMESTAMP
        WHERE id = 'global'
        RETURNING likes, visits;
      `;
      return NextResponse.json({
        likes: Number(updated[0]?.likes || 0),
        visits: Number(updated[0]?.visits || 0),
      });
    }

    const rows = await sql`
      SELECT likes, visits FROM rusper_stats WHERE id = 'global' LIMIT 1;
    `;
    return NextResponse.json({
      likes: Number(rows[0]?.likes || 0),
      visits: Number(rows[0]?.visits || 0),
    });
  } catch (error: any) {
    console.error("Error updating stats:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to update stats" },
      { status: 500 }
    );
  }
}
