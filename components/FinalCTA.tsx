"use client";

import { ExternalLink } from "lucide-react";
import NightSky from "./NightSky";
import { AFFILIATE_URL } from "@/lib/config";
import { track } from "@/lib/tracking";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-night-gradient py-16 text-center text-white-warm sm:py-20">
      <NightSky withMoon={false} />
      <div className="relative mx-auto max-w-2xl px-5">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Ready to Learn More About Yu Sleep?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white-warm/70 sm:text-base">
          Review the complete product presentation, current pricing,
          ingredients and purchase terms directly on the official website.
        </p>
        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          onClick={() => {
            track.finalCtaClick();
            track.exitToOfficialSite("final_cta");
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-coral-cta px-8 py-4 text-sm font-semibold text-white shadow-glow transition hover:brightness-105 sm:text-base"
        >
          Check the Official Yu Sleep Offer
          <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
        </a>
        <p className="mt-4 text-xs text-white-warm/45">
          Independent review &middot; Affiliate link &middot; No additional
          cost to you
        </p>
      </div>
    </section>
  );
}
