"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "yu-sleep-review-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) setVisible(true);
  }, []);

  function choose(consent: "accepted" | "declined") {
    window.localStorage.setItem(STORAGE_KEY, consent);
    setVisible(false);
    // Analytics/marketing scripts that read this value should check it
    // before initializing when consent === "declined".
  }

  if (!visible) return null;

  return (
    <div
      id="cookie-preferences"
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-deep/10 bg-white-warm/98 px-5 py-4 shadow-[0_-8px_30px_-12px_rgba(16,24,47,0.25)] backdrop-blur"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-xs leading-relaxed text-navy-deep/75 sm:text-sm">
          We use cookies to understand how visitors use this site. You can
          accept or decline non-essential cookies at any time.
        </p>
        <div className="flex flex-none gap-2">
          <button
            onClick={() => choose("declined")}
            className="rounded-lg border border-navy-deep/20 px-4 py-2 text-xs font-medium text-navy-deep/80 transition hover:bg-navy-deep/5 sm:text-sm"
          >
            Decline
          </button>
          <button
            onClick={() => choose("accepted")}
            className="rounded-lg bg-navy-deep px-4 py-2 text-xs font-medium text-white-warm transition hover:brightness-110 sm:text-sm"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
