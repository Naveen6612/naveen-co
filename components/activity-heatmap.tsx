
"use client";

import { useMemo } from "react";

type Props = {
  title: string;
  username: string;
  submissions: Record<string, number>;
};

const COLORS = [
  "var(--heat-0)",
  "var(--heat-1)",
  "var(--heat-2)",
  "var(--heat-3)",
  "var(--heat-4)"
];

function getColor(count: number) {
  if (count === 0) return COLORS[0];
  if (count <= 1) return COLORS[1];
  if (count <= 3) return COLORS[2];
  if (count <= 6) return COLORS[3];
  return COLORS[4];
}

export default function ActivityHeatmap({
  title,
  username,
  submissions
}: Props) {
  const data = useMemo(() => {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    // End on the current Saturday.
    const end = new Date(today);
    end.setUTCDate(end.getUTCDate() + (6 - end.getUTCDay()));

    // Start on Sunday, approximately 52 weeks earlier.
    const start = new Date(end);
    start.setUTCDate(start.getUTCDate() - 363);
    start.setUTCDate(start.getUTCDate() - start.getUTCDay());

    const days: {
      date: string;
      count: number;
    }[] = [];

    const current = new Date(start);

    while (current <= end) {
      const date = current.toISOString().slice(0, 10);

      days.push({
        date,
        count: submissions[date] || 0
      });

      current.setUTCDate(current.getUTCDate() + 1);
    }

    const weeks: typeof days[] = [];

    for (let i = 0; i < days.length; i += 7) {
      weeks.push(days.slice(i, i + 7));
    }

    const total = days.reduce(
      (sum, day) => sum + day.count,
      0
    );

    const activeDays = days.filter(
      day => day.count > 0
    ).length;

    return { weeks, total, activeDays };
  }, [submissions]);

  const monthLabels = data.weeks.map((week, index) => {
    const first = week[0];

    if (!first) return null;

    const date = new Date(first.date + "T00:00:00Z");

    // Display the first week of each month.
    if (date.getUTCDate() > 7) return null;

    return {
      index,
      month: date.toLocaleString("en-US", {
        month: "short",
        timeZone: "UTC"
      })
    };
  });

  return (
    <section className="activity-card">
      <div className="activity-top">
        <div>
          <h3>{title}</h3>
          <a
            href={
              title === "LeetCode"
                ? `https://leetcode.com/u/${username}/`
                : `https://codeforces.com/profile/${username}`
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            @{username} ↗
          </a>
        </div>

        <span className="activity-total">
          {data.total} submissions in the past year
        </span>
      </div>

      <div className="activity-stats">
        <span>{data.activeDays} active days</span>
        <span>Past 365 days</span>
      </div>

      <div className="heatmap-scroll">
        <div className="heatmap-content">
          <div className="heatmap-months">
            {monthLabels.map((item, index) => (
              <span key={index}>
                {item?.month || ""}
              </span>
            ))}
          </div>

          <div className="heatmap-grid">
            {data.weeks.map((week, weekIndex) => (
              <div className="heatmap-week" key={weekIndex}>
                {week.map(day => (
                  <div
                    key={day.date}
                    className="heatmap-cell"
                    style={{
                      backgroundColor: getColor(day.count)
                    }}
                    title={`${day.count} submission${
                      day.count === 1 ? "" : "s"
                    } on ${day.date}`}
                    aria-label={`${day.count} submissions on ${day.date}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="heatmap-legend">
        <span>Less</span>

        {COLORS.map((color, index) => (
          <span
            key={index}
            className="heatmap-cell"
            style={{ backgroundColor: color }}
          />
        ))}

        <span>More</span>
      </div>
    </section>
  );
}
