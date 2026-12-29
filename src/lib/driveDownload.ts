export function sniffFileMime(bytes: Uint8Array, contentType: string | null): string | null {
  const b = (i: number) => bytes[i] ?? 0;
  if (b(0) === 0x25 && b(1) === 0x50 && b(2) === 0x44 && b(3) === 0x46) return "application/pdf";
  if (b(0) === 0x89 && b(1) === 0x50 && b(2) === 0x4e && b(3) === 0x47) return "image/png";
  if (b(0) === 0xff && b(1) === 0xd8 && b(2) === 0xff) return "image/jpeg";
  if (b(0) === 0x47 && b(1) === 0x49 && b(2) === 0x46) return "image/gif";
  const type = (contentType ?? "").split(";")[0]?.trim().toLowerCase() ?? "";
  if (type === "application/pdf" || type.startsWith("image/")) return type;
  return null;
}

export type DriveFileData =
  { status: "ok"; mimeType: string; base64: string } | { status: "error"; message: string };

export const DRIVE_FILE_STALE_MS = 30 * 60 * 1000;

export function driveFileStaleTime(query: { state: { data?: unknown } }): number {
  const d = query.state.data as DriveFileData | undefined;
  return d?.status === "ok" ? DRIVE_FILE_STALE_MS : 0;
}
