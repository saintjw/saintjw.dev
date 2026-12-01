"use client";

import { useEffect, useState } from "react";

type Counts = { today: number; yesterday: number; total: number };

// 같은 탭에서 페이지를 옮겨 다닐 때마다 서버를 부르지 않도록 5분 동안 숫자를 재사용한다.
const CACHE_KEY = "visit-counts";
const CACHE_MS = 5 * 60_000;

async function loadCounts(): Promise<Counts | null> {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) ?? "null") as
      | { at: number; counts: Counts }
      | null;
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.counts;
  } catch {}
  const r = await fetch("/api/visits", { method: "POST" });
  if (!r.ok) return null;
  const c = (await r.json()) as Counts;
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), counts: c }));
  } catch {}
  return c;
}

export default function VisitorCounter() {
  const [counts, setCounts] = useState<Counts | null>(null);

  useEffect(() => {
    let alive = true;
    loadCounts()
      .then((c) => {
        if (alive && c) setCounts(c);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (!counts) return null;
  const fmt = (n: number) => n.toLocaleString("ko-KR");
  return (
    <p className="text-xs text-muted" aria-label="방문자 수">
      오늘 <strong className="font-medium text-foreground">{fmt(counts.today)}</strong>
      <span className="mx-1.5 opacity-50">·</span>
      어제 {fmt(counts.yesterday)}
      <span className="mx-1.5 opacity-50">·</span>
      누적 {fmt(counts.total)}
    </p>
  );
}
