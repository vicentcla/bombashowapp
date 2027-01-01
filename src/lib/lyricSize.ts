import { useState } from "react";

const KEY = "lyrics_font_step";
export const LYRIC_SIZES = [0.875, 1, 1.15, 1.3, 1.5, 1.75, 2, 2.3] as const;
const DEFAULT_STEP = 1;

export function clampLyricStep(step: number): number {
  if (!Number.isFinite(step)) return DEFAULT_STEP;
  return Math.min(LYRIC_SIZES.length - 1, Math.max(0, Math.round(step)));
}

function readStep(): number {
  if (typeof window === "undefined") return DEFAULT_STEP;
  const raw = window.localStorage.getItem(KEY);
  return raw === null ? DEFAULT_STEP : clampLyricStep(Number(raw));
}

export function useLyricSize() {
  const [step, setStep] = useState(readStep);
  const change = (delta: number) => {
    const next = clampLyricStep(step + delta);
    setStep(next);
    window.localStorage.setItem(KEY, String(next));
  };
  return {
    fontSize: `${LYRIC_SIZES[step] ?? 1}rem`,
    canShrink: step > 0,
    canGrow: step < LYRIC_SIZES.length - 1,
    shrink: () => change(-1),
    grow: () => change(1),
  };
}
