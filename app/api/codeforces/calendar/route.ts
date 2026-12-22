
import { NextResponse } from "next/server";

export const revalidate = 3600;

const HANDLE = "naveen9980";

export async function GET() {
  try {
    const response = await fetch(
      `https://codeforces.com/api/user.status?handle=${encodeURIComponent(HANDLE)}&from=1&count=10000`,
      {
        next: { revalidate: 3600 }
      }
    );

    if (!response.ok) {
      throw new Error(`Codeforces HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (data.status !== "OK") {
      throw new Error(data.comment || "Codeforces API error");
    }

    const submissions: Record<string, number> = {};

    const cutoff =
      Math.floor(Date.now() / 1000) - 365 * 24 * 60 * 60;

    for (const submission of data.result) {
      if (submission.creationTimeSeconds < cutoff) continue;

      const date = new Date(
        submission.creationTimeSeconds * 1000
      ).toISOString().slice(0, 10);

      submissions[date] = (submissions[date] || 0) + 1;
    }

    const totalSubmissions = Object.values(submissions).reduce(
      (sum, count) => sum + count,
      0
    );

    const activeDays = Object.keys(submissions).length;

    return NextResponse.json({
      handle: HANDLE,
      submissions,
      totalSubmissions,
      activeDays
    });

  } catch (error) {
    console.error("Codeforces API error:", error);

    return NextResponse.json(
      { error: "Unable to fetch Codeforces activity" },
      { status: 502 }
    );
  }
}
