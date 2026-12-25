"use client";
// A mark as a ring that fills up to it; an exam result (`party`) also gets
// confetti for a full mark only. The confetti code loads just then, and never for people who ask
// their device for less motion.
import { useEffect, useRef } from "react";

export default function ScoreRing({ score, failed, party }: { score: number; failed?: boolean; party?: boolean }) {
  const sky = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!party || score !== 100 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let off = false;
    const timer = setTimeout(async () => {
      try {
        const { default: confetti } = await import("canvas-confetti");
        if (!off && sky.current)
          confetti.create(sky.current, { resize: true })({ particleCount: 90, spread: 75, startVelocity: 34, origin: { y: 0.6 }, colors: ["#23493a", "#d4a047", "#7fae98", "#f1dcae"], disableForReducedMotion: true });
      } catch {}
    }, 850);
    return () => {
      off = true;
      clearTimeout(timer);
    };
  }, [score, party]);
  const part = Math.max(0, Math.min(100, score));
  return (
    <div className={"score-ring" + (failed ? " fail" : "")}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle className="rail" cx="50" cy="50" r="44" />
        {part > 0 && <circle className="part" cx="50" cy="50" r="44" pathLength={100} strokeDasharray={part + " 100"} />}
      </svg>
      <p className="exam-score">{score}%</p>
      {party && score === 100 && <canvas ref={sky} className="confetti" aria-hidden="true" />}
    </div>
  );
}
