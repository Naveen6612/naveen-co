
"use client";

import { useEffect, useState } from "react";
import ActivityHeatmap from "./activity-heatmap";

type HeatmapData = {
  submissions: Record<string, number>;
};

export default function CodingActivity() {
  const [leetcode, setLeetcode] = useState<HeatmapData | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadActivity() {
      try {
        const response = await fetch("/api/leetcode/calendar");
        const data = await response.json();

        if (!response.ok || data.error) {
          throw new Error("Unable to load LeetCode activity");
        }

        setLeetcode({
          submissions: data.submissions
        });
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadActivity();
  }, []);

  return (
    <section className="coding-activity">
      <div className="coding-heading">
        <p>MY CONSISTENCY</p>
        <h2>Coding Activity</h2>
        <span>
          A look at my problem-solving journey throughout the year.
        </span>
      </div>

      {loading && <p>Loading coding activity...</p>}

      {leetcode && (
        <ActivityHeatmap
          title="LeetCode"
          username="naveen666"
          submissions={leetcode.submissions}
        />
      )}

      {!loading && error && (
        <p className="activity-error">
          Unable to load LeetCode activity. Please try again later.
        </p>
      )}
    </section>
  );
}
