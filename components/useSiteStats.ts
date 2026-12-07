"use client";

import { useState, useEffect, useCallback } from "react";

interface SiteStats {
  likes: number;
  visits: number;
  liked: boolean;
  loading: boolean;
  toggleLike: () => Promise<void>;
}

export function useSiteStats(): SiteStats {
  const [likes, setLikes] = useState<number>(0);
  const [visits, setVisits] = useState<number>(0);
  const [liked, setLiked] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // Initialize stats and record session visit
  useEffect(() => {
    // Check local liked state
    if (typeof window !== "undefined") {
      const storedLike = localStorage.getItem("rusper_demo_liked");
      if (storedLike === "true") {
        setLiked(true);
      }
    }

    const initStats = async () => {
      try {
        // Check if we need to record a new session visit
        const hasVisitedThisSession = sessionStorage.getItem("rusper_session_visited");
        let res;

        if (!hasVisitedThisSession) {
          sessionStorage.setItem("rusper_session_visited", "true");
          res = await fetch("/api/stats", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ action: "visit" }),
          });
        } else {
          res = await fetch("/api/stats");
        }

        if (res.ok) {
          const data = await res.json();
          setLikes(data.likes ?? 0);
          setVisits(data.visits ?? 0);
        }
      } catch (err) {
        console.warn("Could not sync live stats:", err);
      } finally {
        setLoading(false);
      }
    };

    initStats();
  }, []);

  const toggleLike = useCallback(async () => {
    const nextLiked = !liked;
    const delta = nextLiked ? 1 : -1;

    // Optimistic local update
    setLiked(nextLiked);
    setLikes((prev) => Math.max(0, prev + delta));

    if (typeof window !== "undefined") {
      if (nextLiked) {
        localStorage.setItem("rusper_demo_liked", "true");
      } else {
        localStorage.removeItem("rusper_demo_liked");
      }
    }

    try {
      const res = await fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like", increment: delta }),
      });

      if (res.ok) {
        const data = await res.json();
        setLikes(data.likes ?? 0);
        setVisits(data.visits ?? 0);
      }
    } catch (err) {
      console.warn("Failed to persist like:", err);
    }
  }, [liked]);

  return {
    likes,
    visits,
    liked,
    loading,
    toggleLike,
  };
}
