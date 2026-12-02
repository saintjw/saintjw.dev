import { useSyncExternalStore } from "react";

export type ScoreEntry = {
  value: number;
  date: string;
};

const MAX_ENTRIES = 5;

export function getTopScores(key: string): ScoreEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function submitScore(
  key: string,
  value: number,
  higherIsBetter: boolean
): ScoreEntry[] {
  const current = getTopScores(key);
  const entry: ScoreEntry = { value, date: new Date().toISOString().slice(0, 10) };
  const updated = [...current, entry]
    .sort((a, b) => (higherIsBetter ? b.value - a.value : a.value - b.value))
    .slice(0, MAX_ENTRIES);
  localStorage.setItem(key, JSON.stringify(updated));
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return updated;
}

// 순위표를 화면에 보여 주는 훅. 기록은 브라우저(localStorage)에만 있으므로
// 서버에서는 빈 목록을 그리고, 브라우저에서 읽은 값으로 바로 바뀐다.
// submitScore나 다른 탭에서 기록이 바뀌면 다시 읽는다.
const CHANGE_EVENT = "leaderboardchange";
const NO_SCORES: ScoreEntry[] = [];
const snapshots = new Map<string, { raw: string | null; value: ScoreEntry[] }>();

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

// 같은 내용이면 같은 배열을 돌려줘야 useSyncExternalStore가 다시 그리지 않는다.
function readSnapshot(key: string): ScoreEntry[] {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {}
  const cached = snapshots.get(key);
  if (cached && cached.raw === raw) return cached.value;
  const value = getTopScores(key);
  snapshots.set(key, { raw, value });
  return value;
}

export function useTopScores(key: string): ScoreEntry[] {
  return useSyncExternalStore(subscribe, () => readSnapshot(key), () => NO_SCORES);
}
