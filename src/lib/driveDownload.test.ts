import { describe, expect, it } from "vitest";
import { driveFileStaleTime, DRIVE_FILE_STALE_MS, sniffFileMime } from "./driveDownload";

const enc = (s: string) => new TextEncoder().encode(s);

describe("descarga de partituras", () => {
  it("reconoce un PDF aunque Drive lo sirva como binario genérico", () => {
    expect(sniffFileMime(enc("%PDF-1.7 ..."), "application/octet-stream")).toBe("application/pdf");
  });
  it("rechaza una página de bloqueo HTML", () => {
    expect(sniffFileMime(enc("<!DOCTYPE html><html>"), "text/html; charset=utf-8")).toBeNull();
  });
  it("no guarda en caché una descarga fallida", () => {
    expect(driveFileStaleTime({ state: { data: { status: "error", message: "x" } } })).toBe(0);
    expect(
      driveFileStaleTime({ state: { data: { status: "ok", mimeType: "a", base64: "" } } }),
    ).toBe(DRIVE_FILE_STALE_MS);
  });
});
