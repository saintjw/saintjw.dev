"use client";

import { useEffect, useRef, useState } from "react";
import { submitScore, useTopScores } from "@/lib/leaderboard";
import Leaderboard from "@/components/Leaderboard";
import ShareButton from "@/components/ShareButton";

const HOLE_COUNT = 9;
const DURATION = 30;
const LEADERBOARD_KEY = "whack-a-mole-leaderboard";

function randomHole(exclude: number | null) {
  let next = Math.floor(Math.random() * HOLE_COUNT);
  while (next === exclude) next = Math.floor(Math.random() * HOLE_COUNT);
  return next;
}

// 두더지가 숨어 있는 시간과 보이는 시간(ms). 매번 조금씩 달라야 예측하기 어렵다.
const hiddenGap = () => 150 + Math.random() * 250;
const visibleTime = () => 550 + Math.random() * 450;

export default function WhackAMole() {
  const [playing, setPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [moleIndex, setMoleIndex] = useState<number | null>(null);
  const topScores = useTopScores(LEADERBOARD_KEY);

  // 게임 진행은 타이머 콜백과 클릭 처리에서만 바뀐다. 최신 값은 ref로 함께 들고 다닌다.
  const moleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clockRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const moleRef = useRef<number | null>(null);
  const scoreRef = useRef(0);
  const playingRef = useRef(false);

  function clearTimers() {
    if (moleTimerRef.current) clearTimeout(moleTimerRef.current);
    if (clockRef.current) clearInterval(clockRef.current);
    moleTimerRef.current = null;
    clockRef.current = null;
  }

  // 화면을 떠나면 남은 타이머를 정리한다.
  useEffect(() => clearTimers, []);

  function showMole(index: number | null) {
    moleRef.current = index;
    setMoleIndex(index);
  }

  function hideMole() {
    showMole(null);
    if (!playingRef.current) return;
    moleTimerRef.current = setTimeout(spawnMole, hiddenGap());
  }

  function spawnMole() {
    if (!playingRef.current) return;
    showMole(randomHole(moleRef.current));
    moleTimerRef.current = setTimeout(hideMole, visibleTime());
  }

  function endGame() {
    clearTimers();
    playingRef.current = false;
    setPlaying(false);
    showMole(null);
    if (scoreRef.current > 0) submitScore(LEADERBOARD_KEY, scoreRef.current, true);
  }

  function startGame() {
    clearTimers();
    scoreRef.current = 0;
    playingRef.current = true;
    setScore(0);
    setTimeLeft(DURATION);
    setPlaying(true);

    let remaining = DURATION;
    clockRef.current = setInterval(() => {
      remaining -= 1;
      setTimeLeft(remaining);
      if (remaining <= 0) endGame();
    }, 1000);
    spawnMole();
  }

  function handleHoleClick(index: number) {
    if (!playingRef.current || index !== moleRef.current) return;
    if (moleTimerRef.current) clearTimeout(moleTimerRef.current);
    scoreRef.current += 1;
    setScore(scoreRef.current);
    hideMole();
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-6 text-lg font-medium text-foreground">
        <span>점수: {score}</span>
        <span>남은 시간: {timeLeft}s</span>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: HOLE_COUNT }).map((_, i) => (
          <button
            key={i}
            onClick={() => handleHoleClick(i)}
            className="flex h-20 w-20 items-center justify-center rounded-2xl border border-border bg-card text-4xl transition-colors hover:bg-accent-soft sm:h-24 sm:w-24"
          >
            {moleIndex === i ? "🐹" : ""}
          </button>
        ))}
      </div>

      {!playing && (
        <button
          onClick={startGame}
          className="rounded-full border border-border bg-card px-6 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent-soft"
        >
          {timeLeft === 0 ? "다시 시작" : "시작하기"}
        </button>
      )}

      {!playing && timeLeft === 0 && (
        <>
          <p className="text-muted">이번 판 점수: {score}점</p>
          <ShareButton
            title="두더지 잡기"
            text={`두더지 잡기에서 ${score}점 기록했어요! 도전해보세요`}
          />
        </>
      )}

      <Leaderboard entries={topScores} unit="점" />
    </div>
  );
}
