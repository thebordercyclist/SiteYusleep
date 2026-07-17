"use client";

import { Moon } from "lucide-react";

function scrollToDisclosure() {
  document
    .getElementById("affiliate-disclosure")
    ?.scrollIntoView({ behavior: "smooth" });
}

export default function Header() {
  return (
    <div className="w-full bg-navy-deep text-white-warm/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          <Moon className="h-3.5 w-3.5 text-lavender-light" strokeWidth={1.75} />
          <span className="tracking-wide">
            Independent Yu Sleep Review
            <span className="hidden text-white-warm/50 sm:inline">
              {" "}
              &middot; Updated 2026
            </span>
          </span>
        </div>
        <button
          onClick={scrollToDisclosure}
          className="rounded-full border border-white-warm/20 px-3 py-1 text-white-warm/70 transition hover:border-white-warm/40 hover:text-white-warm"
        >
          Affiliate Disclosure
        </button>
      </div>
    </div>
  );
}
