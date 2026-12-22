
import { NextResponse } from "next/server";

export const revalidate = 3600;

const BASE_URL = "https://alfa-leetcode-api.onrender.com";
const USERNAME = "naveen666";

type CalendarResponse = {
  submissionCalendar?: string | Record<string, number>;
};

function parseCalendar(data: CalendarResponse) {
  const raw = data.submissionCalendar;

  if (!raw) return {};

  const calendar =
    typeof raw === "string" ? JSON.parse(raw) : raw;

  const daily: Record<string, number> = {};

  for (const [timestamp, count] of Object.entries(calendar)) {
    const date = new Date(Number(timestamp) * 1000)
      .toISOString()
      .slice(0, 10);

    daily[date] = (daily[date] || 0) + Number(count);
  }

  return daily;
}

export async function GET() {
  try {
    const currentYear = new Date().getUTCFullYear();
    const years = [currentYear - 1, currentYear];

    const submissions: Record<string, number> = {};

    // Fetch sequentially to be considerate of API rate limits.
    for (const year of years) {
      const response = await fetch(
        `${BASE_URL}/${USERNAME}/calendar?year=${year}`,
        {
          next: { revalidate: 3600 }
        }
      );

      if (!response.ok) {
        throw new Error(`LeetCode API failed for ${year}`);
      }

      const data: CalendarResponse = await response.json();
      const calendar = parseCalendar(data);

      Object.assign(
        submissions,
        Object.fromEntries(
          Object.entries(calendar).map(([date, count]) => [
            date,
            (submissions[date] || 0) + count
          ])
        )
      );
    }

    const today = new Date();
    const cutoff = new Date(today);
    cutoff.setUTCDate(cutoff.getUTCDate() - 364);

    for (const date of Object.keys(submissions)) {
      if (new Date(`${date}T00:00:00Z`) < cutoff) {
        delete submissions[date];
      }
    }

    const total = Object.values(submissions).reduce(
      (sum, count) => sum + count,
      0
    );

    const activeDays = Object.values(submissions).filter(
      count => count > 0
    ).length;

    return NextResponse.json({
      username: USERNAME,
      submissions,
      totalSubmissions: total,
      activeDays
    });

  } catch (error) {
    console.error("LeetCode calendar error:", error);

    return NextResponse.json(
      { error: "Unable to fetch LeetCode calendar" },
      { status: 502 }
    );
  }
}
