import { NextResponse } from "next/server";

const FALLBACK_APOD = {
  title: "Aurora Borealis & Night Sky Archive",
  date: null,
  explanation:
    "Live NASA Astronomy Picture of the Day is temporarily rate-limited or unreachable right now. Add a free NASA API key (NEXT_PUBLIC_NASA_API_KEY or NASA_API_KEY) from api.nasa.gov to enable uninterrupted daily feeds.",
  media_type: "image",
  url: "/images/aurora.jpg",
  hdurl: null,
  fallback: true,
};

async function fetchApod(apiKey, dateStr) {
  const params = new URLSearchParams({
    api_key: apiKey,
    thumbs: "true",
  });
  if (dateStr) params.set("date", dateStr);

  const res = await fetch(`https://api.nasa.gov/planetary/apod?${params.toString()}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`NASA APOD HTTP ${res.status}`);
  }
  return res.json();
}

export async function GET() {
  const apiKey =
    process.env.NASA_API_KEY ||
    process.env.NEXT_PUBLIC_NASA_API_KEY ||
    "DEMO_KEY";

  try {
    const data = await fetchApod(apiKey);
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    // Retry with yesterday's UTC date in case today's APOD hasn't published yet
    try {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      const data = await fetchApod(apiKey, yesterday);
      return NextResponse.json(data, {
        headers: {
          "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
        },
      });
    } catch {
      return NextResponse.json(FALLBACK_APOD, { status: 200 });
    }
  }
}
