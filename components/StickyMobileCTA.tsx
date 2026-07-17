"use client";

import { useEffect, useState } from "react";
import { AFFILIATE_URL } from "@/lib/config";
import { track } from "@/lib/tracking";

export default function StickyMobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const vsl = document.getElementById("vsl");
    if (!vsl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Reveal once the VSL section has been scrolled past (out of view, above viewport)
        setShow(entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    observer.observe(vsl);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-navy-deep/10 bg-white-warm/98 p-3 backdrop-blur transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      aria-hidden={!show}
    >
      <a
        href={AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer nofollow sponsored"
        onClick={() => track.exitToOfficialSite("sticky_mobile_cta")}
        className="block rounded-xl bg-coral-cta py-3 text-center text-sm font-semibold text-white shadow-glow"
      >
        Check Current Price and Availability
      </a>
    </div>
  );
}
