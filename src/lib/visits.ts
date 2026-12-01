import { createHash } from "node:crypto";
import { Redis } from "@upstash/redis";

// 방문자 수 세기. 같은 사람(IP+브라우저)은 하루에 한 번만 센다.
// IP는 저장하지 않고, 날짜를 섞은 해시로만 하루 동안 중복 여부를 확인한 뒤 지운다.
// 운영 환경에서는 이야기방과 같은 Upstash Redis를 쓰고, 로컬 개발에서는 메모리에 담는다.

export type VisitCounts = { today: number; yesterday: number; total: number };

const TOTAL_KEY = "visits:total";
const dayKey = (day: string) => `visits:day:${day}`;
const seenKey = (day: string) => `visits:seen:${day}`;

const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = url && token ? new Redis({ url, token }) : null;

// 검색 로봇·미리보기 봇은 방문자로 세지 않는다.
const BOT_RE =
  /bot|crawl|spider|slurp|preview|fetch|monitor|headless|lighthouse|python|curl|wget|axios|node-fetch|facebookexternalhit|kakaotalk-scrap|yeti|daum/i;

export function isBot(userAgent: string): boolean {
  return !userAgent || BOT_RE.test(userAgent);
}

/** 한국 시간 기준 날짜(YYYY-MM-DD). offsetDays=-1이면 어제. */
function kstDay(offsetDays = 0): string {
  const d = new Date(Date.now() + 9 * 3600_000 + offsetDays * 86400_000);
  return d.toISOString().slice(0, 10);
}

function visitorId(ip: string, userAgent: string, day: string): string {
  return createHash("sha256").update(`${day}|${ip}|${userAgent}`).digest("hex").slice(0, 24);
}

// ── 로컬 개발용 메모리 저장소 ──
type MemoryStore = { seen: Set<string>; days: Map<string, number>; total: number };
const g = globalThis as unknown as { __visitMemory?: MemoryStore };
const memory: MemoryStore = (g.__visitMemory ??= { seen: new Set(), days: new Map(), total: 0 });

/** 방문 한 번을 기록한다. 오늘 처음 온 사람이면 오늘·누적이 1씩 오른다. */
export async function recordVisit(ip: string, userAgent: string): Promise<void> {
  const day = kstDay();
  const id = visitorId(ip, userAgent, day);
  if (!redis) {
    const key = `${day}|${id}`;
    if (memory.seen.has(key)) return;
    memory.seen.add(key);
    memory.days.set(day, (memory.days.get(day) ?? 0) + 1);
    memory.total += 1;
    return;
  }
  const added = await redis.sadd(seenKey(day), id);
  if (added !== 1) return;
  const p = redis.pipeline();
  p.expire(seenKey(day), 2 * 86400); // 중복 확인용 해시는 이틀 뒤 사라진다
  p.incr(dayKey(day));
  p.expire(dayKey(day), 400 * 86400);
  p.incr(TOTAL_KEY);
  await p.exec();
}

export async function getVisitCounts(): Promise<VisitCounts> {
  const today = kstDay();
  const yesterday = kstDay(-1);
  if (!redis) {
    return {
      today: memory.days.get(today) ?? 0,
      yesterday: memory.days.get(yesterday) ?? 0,
      total: memory.total,
    };
  }
  const [t, y, total] = await redis.mget<(number | string | null)[]>(
    dayKey(today),
    dayKey(yesterday),
    TOTAL_KEY,
  );
  return { today: Number(t ?? 0), yesterday: Number(y ?? 0), total: Number(total ?? 0) };
}
