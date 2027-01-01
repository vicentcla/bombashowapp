import { useEffect, useRef } from "react";
import { pushBackEntry } from "@/lib/backStack";

export function useBackClose(open: boolean, onClose: () => void) {
  const ref = useRef(onClose);
  ref.current = onClose;
  useEffect(() => {
    if (!open) return;
    return pushBackEntry(() => ref.current());
  }, [open]);
}
