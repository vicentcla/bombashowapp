import { describe, expect, it } from "vitest";
import {
  OFFLINE_STORE_KEY,
  clearOfflineData,
  isEssentialKey,
  mergeOfflineEntries,
  readOfflineStore,
  writeOfflineStore,
} from "./offlineCache";

function memoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, v),
    removeItem: (k: string) => void map.delete(k),
  };
}

describe("caché sin conexión", () => {
  it("solo guarda lo esencial, no partituras ni gestión", () => {
    expect(isEssentialKey(["lyrics"])).toBe(true);
    expect(isEssentialKey(["setlist_items", "abc"])).toBe(true);
    expect(isEssentialKey(["drive_file", "abc"])).toBe(false);
    expect(isEssentialKey(["all_users"])).toBe(false);
    expect(isEssentialKey(["master_password"])).toBe(false);
    const merged = mergeOfflineEntries(
      {},
      [
        { key: ["lyrics"], data: [1], at: 10 },
        { key: ["drive_file", "x"], data: "pdf", at: 10 },
      ],
      20,
    );
    expect(Object.keys(merged)).toEqual(['["lyrics"]']);
  });

  it("no entrega los datos guardados a otra cuenta", () => {
    const storage = memoryStorage();
    writeOfflineStore(storage, {
      user: "vicent",
      entries: { '["lyrics"]': { key: ["lyrics"], data: [1], at: 1 } },
    });
    expect(readOfflineStore(storage, "vicent")?.entries['["lyrics"]']?.data).toEqual([1]);
    expect(readOfflineStore(storage, "otro")).toBeNull();
  });

  it("vaciar la caché borra de verdad lo guardado", () => {
    const storage = memoryStorage();
    writeOfflineStore(storage, { user: "vicent", entries: {} });
    clearOfflineData(storage);
    expect(storage.getItem(OFFLINE_STORE_KEY)).toBeNull();
    expect(readOfflineStore(storage, "vicent")).toBeNull();
  });
});
