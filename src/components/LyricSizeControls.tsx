import { AArrowDown, AArrowUp } from "lucide-react";

export function LyricSizeControls({
  canShrink,
  canGrow,
  shrink,
  grow,
}: {
  canShrink: boolean;
  canGrow: boolean;
  shrink: () => void;
  grow: () => void;
  fontSize?: string;
}) {
  const cls = "comic-sm comic-press rounded p-1.5 disabled:opacity-40";
  return (
    <div className="flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={shrink}
        disabled={!canShrink}
        aria-label="Letra más pequeña"
        className={cls}
      >
        <AArrowDown className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={grow}
        disabled={!canGrow}
        aria-label="Letra más grande"
        className={cls}
      >
        <AArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}
