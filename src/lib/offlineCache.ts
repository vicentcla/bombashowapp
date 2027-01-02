import type { QueryClient, QueryKey } from "@tanstack/react-query";

export const OFFLINE_STORE_KEY = "lbs_offline_v1";
const MAX_CHARS = 2_500_000;
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const ESSENTIAL = new Set([
  "arrangements",
  "street_songs",
  "lyrics",
  "setlists",
  "setlist_items",
  "play_events",
  "reset_periods",
  "bolos",
  "bolo_items",
  "notices",
  "my-profile",
  "my-role",
  "profile-tab-order",
]);

export type OfflineEntry = { key: QueryKey; data: unknown; at: number };
export type OfflineStore = { user: string; entries: Record<string, OfflineEntry> };

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function isEssentialKey(key: QueryKey): boolean {
  const first = key[0];
  return typeof first === "string" && ESSENTIAL.has(first);
}

export function readOfflineStore(storage: StorageLike, userId: string): OfflineStore | null {
  try {
    const raw = storage.getItem(OFFLINE_STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OfflineStore> | null;
    if (!parsed || parsed.user !== userId || typeof parsed.entries !== "object") return null;
    return { user: userId, entries: parsed.entries ?? {} };
  } catch {
    return null;
  }
}

export function mergeOfflineEntries(
  previous: Record<string, OfflineEntry>,
  current: OfflineEntry[],
  now: number,
): Record<string, OfflineEntry> {
  const out: Record<string, OfflineEntry> = {};
  for (const [hash, entry] of Object.entries(previous)) {
    if (isEssentialKey(entry.key) && now - entry.at < MAX_AGE_MS) out[hash] = entry;
  }
  for (const entry of current) {
    if (isEssentialKey(entry.key) && entry.data !== undefined) {
      out[JSON.stringify(entry.key)] = entry;
    }
  }
  return out;
}

export function writeOfflineStore(storage: StorageLike, store: OfflineStore): boolean {
  try {
    const text = JSON.stringify(store);
    if (text.length > MAX_CHARS) return false;
    storage.setItem(OFFLINE_STORE_KEY, text);
    return true;
  } catch {
    return false;
  }
}

export function restoreOfflineData(qc: QueryClient, userId: string) {
  const store = readOfflineStore(window.localStorage, userId);
  if (!store) return;
  for (const entry of Object.values(store.entries)) {
    if (!isEssentialKey(entry.key)) continue;
    if (qc.getQueryData(entry.key) === undefined) {
      qc.setQueryData(entry.key, entry.data, { updatedAt: entry.at });
    }
  }
}

export function saveOfflineData(qc: QueryClient, userId: string) {
  const current: OfflineEntry[] = qc
    .getQueryCache()
    .getAll()
    .filter((q) => q.state.status === "success" && q.state.data !== undefined)
    .map((q) => ({ key: q.queryKey, data: q.state.data, at: q.state.dataUpdatedAt }));
  const previous = readOfflineStore(window.localStorage, userId)?.entries ?? {};
  const now = Date.now();
  const merged = mergeOfflineEntries(previous, current, now);
  if (writeOfflineStore(window.localStorage, { user: userId, entries: merged })) return;
  writeOfflineStore(window.localStorage, {
    user: userId,
    entries: mergeOfflineEntries({}, current, now),
  });
}

export function clearOfflineData(storage: StorageLike = window.localStorage) {
  try {
    storage.removeItem(OFFLINE_STORE_KEY);
  } catch {
    /* ignore */
  }
}

export async function clearAllOfflineCache() {
  clearOfflineData();
  if (typeof caches !== "undefined") {
    const names = await caches.keys();
    await Promise.allSettled(
      names.filter((n) => /workbox|precache|runtime/i.test(n)).map((n) => caches.delete(n)),
    );
  }
  if ("serviceWorker" in navigator) {
    const regs = await navigator.serviceWorker.getRegistrations();
    await Promise.allSettled(
      regs
        .filter((r) => {
          const url = r.active?.scriptURL ?? r.waiting?.scriptURL ?? r.installing?.scriptURL ?? "";
          return url.endsWith("/sw.js");
        })
        .map((r) => r.unregister()),
    );
  }
}
