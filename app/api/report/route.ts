import { NextResponse } from "next/server";
import { neon } from "@neondatabase/serverless";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      title,
      category,
      severity,
      osVersion,
      rusperVersion,
      targetApp,
      contact,
      stepsToReproduce,
      expectedBehavior,
      actualBehavior,
      additionalNotes,
      logs,
      customModel,
    } = body;

    if (!title || !category || !stepsToReproduce) {
      return NextResponse.json(
        { error: "Missing required fields (Title, Category, Steps to Reproduce)" },
        { status: 400 }
      );
    }

    const referenceId = `RUSPER-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const databaseUrl = process.env.DATABASE_URL;

    if (!databaseUrl) {
      // Graceful fallback when user hasn't set DATABASE_URL in .env yet
      console.warn("DATABASE_URL is not configured in environment variables. Simulating successful report submission.");
      return NextResponse.json({
        success: true,
        referenceId,
        mock: true,
        message: "Bug report received (Mock mode - place your DATABASE_URL in .env.local to persist directly to Neon DB).",
      });
    }

    const sql = neon(databaseUrl);

    // Auto-create table if not exists
    await sql`
      CREATE TABLE IF NOT EXISTS rusper_bug_reports (
        id SERIAL PRIMARY KEY,
        reference_id VARCHAR(64) UNIQUE NOT NULL,
        title TEXT NOT NULL,
        category VARCHAR(128) NOT NULL,
        severity VARCHAR(32) NOT NULL DEFAULT 'medium',
        os_version VARCHAR(128),
        rusper_version VARCHAR(64),
        target_app VARCHAR(128),
        contact VARCHAR(256),
        steps_to_reproduce TEXT NOT NULL,
        expected_behavior TEXT,
        actual_behavior TEXT,
        additional_notes TEXT,
        logs TEXT,
        custom_model VARCHAR(128),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Insert report record
    await sql`
      INSERT INTO rusper_bug_reports (
        reference_id,
        title,
        category,
        severity,
        os_version,
        rusper_version,
        target_app,
        contact,
        steps_to_reproduce,
        expected_behavior,
        actual_behavior,
        additional_notes,
        logs,
        custom_model
      ) VALUES (
        ${referenceId},
        ${title},
        ${category},
        ${severity || "medium"},
        ${osVersion || "Unknown"},
        ${rusperVersion || "v0.1.0"},
        ${targetApp || "N/A"},
        ${contact || "Anonymous"},
        ${stepsToReproduce},
        ${expectedBehavior || ""},
        ${actualBehavior || ""},
        ${additionalNotes || ""},
        ${logs || ""},
        ${customModel || "gemini-3.5-transcribe-live"}
      );
    `;

    return NextResponse.json({
      success: true,
      referenceId,
      message: "Bug report recorded successfully into Neon Postgres database.",
    });
  } catch (error: any) {
    console.error("Error saving bug report to Neon DB:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to submit bug report" },
      { status: 500 }
    );
  }
}
