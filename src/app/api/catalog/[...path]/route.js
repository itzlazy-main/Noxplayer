import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const API_HOSTS = [
  "https://saavn.bycomsolutions.com",
  "https://saavn.sumit.co",
];

const ALLOWED_PATH = /^\/(modules|search(?:\/(?:songs|albums|artists|playlists))?|songs(?:\/[^/]+(?:\/suggestions)?)?|albums|playlists|artists(?:\/[^/]+\/(?:songs|albums))?)$/;

export async function GET(request, { params }) {
  const resolvedParams = await params;
  const path = "/" + (resolvedParams.path || []).join("/");
  if (!ALLOWED_PATH.test(path)) {
    return NextResponse.json({ error: "Unsupported catalogue route" }, { status: 404 });
  }

  const query = request.nextUrl.search;
  let lastStatus = 503;

  for (const host of API_HOSTS) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    try {
      const upstream = await fetch(`${host}/api${path}${query}`, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller.signal,
        cache: "no-store",
      });
      if (!upstream.ok) {
        lastStatus = upstream.status;
        continue;
      }
      const body = await upstream.text();
      return new Response(body, {
        status: 200,
        headers: {
          "Content-Type": upstream.headers.get("content-type") || "application/json",
          "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600",
        },
      });
    } catch {
      // Try the next documented public API host.
    } finally {
      clearTimeout(timeout);
    }
  }

  return NextResponse.json(
    { error: "Music catalogue is temporarily unavailable" },
    { status: lastStatus >= 500 ? 503 : lastStatus },
  );
}
