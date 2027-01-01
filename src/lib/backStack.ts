const KEY = "__lbsModal";

type Entry = { depth: number; close: () => void };

const active: Entry[] = [];
let listening = false;

function marker(): number {
  const s: unknown = window.history.state;
  if (s && typeof s === "object" && KEY in s) {
    const v = (s as Record<string, unknown>)[KEY];
    return typeof v === "number" ? v : 0;
  }
  return 0;
}

function top(): number {
  return active.reduce((m, e) => Math.max(m, e.depth), 0);
}

function sync() {
  const m = marker();
  for (const e of active.filter((x) => x.depth > m)) {
    active.splice(active.indexOf(e), 1);
    e.close();
  }
  if (m > top()) window.history.back();
}

export function pushBackEntry(close: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  if (!listening) {
    listening = true;
    window.addEventListener("popstate", sync);
  }
  const depth = Math.max(top(), marker()) + 1;
  const entry: Entry = { depth, close };
  active.push(entry);
  const prev: unknown = window.history.state;
  const base = prev && typeof prev === "object" ? prev : {};
  window.History.prototype.pushState.call(window.history, { ...base, [KEY]: depth }, "");
  return () => {
    const i = active.indexOf(entry);
    if (i === -1) return;
    active.splice(i, 1);
    window.setTimeout(() => {
      if (marker() > top()) window.history.back();
    }, 0);
  };
}
