import { ALL_NAV } from "@/lib/nav";

const SW_URL = "/sw.js";
const PREVIEW_LABEL = /^(?:id-preview|preview)(?:-[a-z0-9]+)?--.+$/;
const LOVABLE_HOSTS = [".lovable.app", ".gpt-eng.com", ".gptengineer.run"];
const DEV_HOSTS = ["lovableproject.com", "lovableproject-dev.com", "beta.lovable.dev"];

function registrationRefused(): boolean {
  if (!import.meta.env.PROD) return true;
  try {
    if (window.self !== window.top) return true;
  } catch {
    return true;
  }
  if (new URLSearchParams(window.location.search).get("sw") === "off") return true;
  const host = window.location.hostname.toLowerCase();
  const label = host.split(".")[0] ?? "";
  if (LOVABLE_HOSTS.some((h) => host.endsWith(h))) {
    if (PREVIEW_LABEL.test(label)) return true;
    if (/^project--.+-dev$/.test(label)) return true;
  }
  return DEV_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
}

async function unregisterAppWorkers() {
  const regs = await navigator.serviceWorker.getRegistrations();
  await Promise.allSettled(
    regs
      .filter((r) => {
        const url = r.active?.scriptURL ?? r.waiting?.scriptURL ?? r.installing?.scriptURL ?? "";
        return url.endsWith(SW_URL);
      })
      .map((r) => r.unregister()),
  );
}

async function warmPages(registration: ServiceWorkerRegistration, force: boolean) {
  try {
    const cache = await caches.open(`workbox-runtime-${registration.scope}`);
    const paths = new Set<string>([
      window.location.pathname,
      "/",
      "/auth",
      "/centro",
      ...ALL_NAV.map((n) => n.to as string),
    ]);
    for (const path of paths) {
      if (path.startsWith("/~oauth")) continue;
      if (!force && (await cache.match(path))) continue;
      await cache.add(path).catch(() => undefined);
    }
  } catch {
    /* ignore */
  }
}

export async function setupOffline() {
  if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
  if (registrationRefused()) {
    await unregisterAppWorkers().catch(() => undefined);
    return;
  }
  try {
    const registration = await navigator.serviceWorker.register(SW_URL, { scope: "/" });
    void warmPages(registration, false);
    registration.addEventListener("updatefound", () => {
      const worker = registration.installing;
      worker?.addEventListener("statechange", () => {
        if (worker.state === "activated") void warmPages(registration, true);
      });
    });
  } catch {
    /* ignore */
  }
}
