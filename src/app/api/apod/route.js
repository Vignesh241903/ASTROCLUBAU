import { NextResponse } from "next/server";

const FALLBACK_APOD = {
  title: "Aurora Borealis & Night Sky Archive",
  date: null,
  explanation:
    "NASA's Astronomy Picture of the Day server is temporarily unavailable (upstream 503). Displaying Astroclub AU's curated night-sky archive until the live feed resumes.",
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
    signal: AbortSignal.timeout(3000),
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    const err = new Error(`NASA APOD HTTP ${res.status}`);
    err.status = res.status;
    throw err;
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
  } catch (err) {
    // Only retry yesterday's UTC date when today's APOD isn't published yet (404)
    if (err?.status === 404) {
      try {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        const data = await fetchApod(apiKey, yesterday);
        return NextResponse.json(data, {
          headers: {
            "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
          },
        });
      } catch {
        // Fall through to cached fallback
      }
    }

    return NextResponse.json(FALLBACK_APOD, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=3600",
      },
    });
  }
}
