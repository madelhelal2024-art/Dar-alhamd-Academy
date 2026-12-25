"use client";
// A dashboard number that counts up to its value ("$12.50" and "3.0" keep
// their sign and decimals). It starts as the real value, so nothing depends
// on the animation, and people who ask for less motion see just that.
import { useEffect, useRef, useState } from "react";

export default function Count({ value }: { value: string | number }) {
  const text = String(value);
  const [shown, show] = useState(text);
  const from = useRef(0);
  useEffect(() => {
    const m = /^(\D*)(\d+(?:\.(\d+))?)(\D*)$/.exec(text);
    const end = m ? Number(m[2]) : 0;
    const start = from.current;
    from.current = end;
    if (!m || end === start || matchMedia("(prefers-reduced-motion: reduce)").matches) return show(text);
    const t0 = performance.now();
    let frame = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / 700));
      show(k < 1 ? m[1] + (start + (end - start) * (1 - (1 - k) ** 3)).toFixed(m[3]?.length || 0) + m[4] : text);
      if (k < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [text]);
  return <>{shown}</>;
}
