// Lightweight event tracking helpers. Each function is a safe no-op until
// GA4 / Meta Pixel / TikTok Pixel / Clarity are wired up in app/layout.tsx.
// Call these from components instead of pushing directly to `window`, so the
// analytics integration can be swapped in one place.

type EventName =
  | "hero_cta_click"
  | "vsl_start"
  | "vsl_progress_25"
  | "vsl_progress_50"
  | "vsl_progress_75"
  | "vsl_complete"
  | "cta_below_vsl_click"
  | "final_cta_click"
  | "exit_to_official_site";

function pushEvent(name: EventName, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;

  // Google Analytics 4 (gtag.js)
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (...args: unknown[]) => void };
  };

  try {
    w.gtag?.("event", name, params ?? {});
    w.fbq?.("trackCustom", name, params ?? {});
    w.ttq?.track?.(name, params ?? {});
  } catch {
    // Analytics should never break the page experience.
  }
}

export const track = {
  heroCtaClick: () => pushEvent("hero_cta_click"),
  vslStart: () => pushEvent("vsl_start"),
  vslProgress25: () => pushEvent("vsl_progress_25"),
  vslProgress50: () => pushEvent("vsl_progress_50"),
  vslProgress75: () => pushEvent("vsl_progress_75"),
  vslComplete: () => pushEvent("vsl_complete"),
  ctaBelowVslClick: () => pushEvent("cta_below_vsl_click"),
  finalCtaClick: () => pushEvent("final_cta_click"),
  exitToOfficialSite: (source: string) =>
    pushEvent("exit_to_official_site", { source }),
};
