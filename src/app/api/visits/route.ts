import { getVisitCounts, isBot, recordVisit } from "@/lib/visits";

// 푸터 방문자 카운터가 페이지를 열 때 한 번 부른다. 방문을 기록하고 오늘·어제·누적 수를 돌려준다.
// POST는 캐시되지 않으므로 늘 최신 숫자가 나간다.
export async function POST(request: Request) {
  const ua = request.headers.get("user-agent") ?? "";
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  try {
    if (!isBot(ua)) await recordVisit(ip, ua);
    const counts = await getVisitCounts();
    return Response.json(counts, {
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  } catch {
    return Response.json({ error: "unavailable" }, { status: 503 });
  }
}
