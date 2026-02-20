import { useEffect, useState } from "react";

export function useCountUp(target, durationMs = 1200, startOnMount = false) {
  const [value, setValue] = useState(startOnMount ? 0 : target);
  const [started, setStarted] = useState(startOnMount);

  useEffect(() => {
    if (!started) return;
    const start = performance.now();

    const tick = now => {
      const progress = Math.min(1, (now - start) / durationMs);
      const next = Math.round(target * progress);
      setValue(next);
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }, [durationMs, started, target]);

  return { value, start: () => setStarted(true) };
}

