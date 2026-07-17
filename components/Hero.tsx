"use client";

import { Leaf, Moon as MoonIcon, Sunrise, ShieldCheck, ExternalLink } from "lucide-react";
import NightSky from "./NightSky";
import { AFFILIATE_URL } from "@/lib/config";
import { track } from "@/lib/tracking";

const BENEFITS = [
  { icon: MoonIcon, text: "Supports a calmer nighttime routine" },
  { icon: Leaf, text: "Designed to help reduce occasional nighttime restlessness" },
  { icon: Sunrise, text: "Helps support refreshed morning energy" },
];

function scrollToVSL() {
  document.getElementById("vsl")?.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-night-gradient text-white-warm">
      <NightSky />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-16 pt-14 md:grid-cols-2 md:items-center md:pb-24 md:pt-20">
        <div>
          <span className="inline-block rounded-full border border-lavender-light/30 bg-white-warm/5 px-3 py-1 text-xs font-medium uppercase tracking-wide text-lavender-light">
            Independent Product Review
          </span>

          <h1 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl md:text-[2.6rem] md:leading-[1.15]">
            Could Your Nighttime Routine Be Working Against Your Sleep?
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white-warm/75 sm:text-lg">
            Discover why so many adults struggle with restless nights, frequent
            wake-ups and low morning energy — and learn about a plant-based
            nighttime formula designed to support deeper, more restful sleep.
          </p>

          <ul className="mt-7 space-y-3">
            {BENEFITS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm sm:text-base">
                <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-teal-trust/15">
                  <Icon className="h-4 w-4 text-teal-trust" strokeWidth={1.75} />
                </span>
                <span className="text-white-warm/85">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => {
                track.heroCtaClick();
                scrollToVSL();
              }}
              className="rounded-xl bg-coral-cta px-6 py-3.5 text-center text-sm font-semibold text-white shadow-glow transition hover:brightness-105 sm:text-base"
            >
              Watch the Free Sleep Presentation
            </button>
            <a
              href={AFFILIATE_URL}
              target="_blank"
              rel="noopener noreferrer nofollow sponsored"
              onClick={() => track.exitToOfficialSite("hero_secondary")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white-warm/25 px-6 py-3.5 text-center text-sm font-semibold text-white-warm transition hover:bg-white-warm/10 sm:text-base"
            >
              Visit the Official Yu Sleep Website
              <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>

          <p className="mt-4 max-w-md text-xs leading-relaxed text-white-warm/55">
            Disclosure: This is an independent review page. We may receive
            compensation if you purchase through links on this website, at no
            additional cost to you.
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="relative rounded-3xl border border-white-warm/10 bg-white-warm/5 p-6 backdrop-blur-sm">
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-gradient-to-b from-navy-night to-navy-deep">
              {/* Calm bedroom / nighttime motif, illustrated in SVG to avoid unauthorized product photography */}
              <svg viewBox="0 0 200 240" className="h-4/5 w-4/5" aria-hidden="true">
                <ellipse cx="100" cy="215" rx="70" ry="10" fill="#10182F" opacity="0.5" />
                <rect x="40" y="150" width="120" height="55" rx="10" fill="#8275C7" opacity="0.25" />
                <rect x="30" y="140" width="140" height="20" rx="10" fill="#DCD8F4" opacity="0.35" />
                <circle cx="140" cy="55" r="30" fill="#D9B66F" opacity="0.85" />
                <circle cx="130" cy="45" r="24" fill="#182445" />
                <circle cx="45" cy="40" r="2" fill="#FAF9F6" opacity="0.8" />
                <circle cx="65" cy="70" r="1.5" fill="#FAF9F6" opacity="0.6" />
                <circle cx="30" cy="90" r="1.5" fill="#FAF9F6" opacity="0.7" />
                <circle cx="85" cy="30" r="1.5" fill="#FAF9F6" opacity="0.6" />
              </svg>
            </div>
            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-teal-trust/10 p-3.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-teal-trust" strokeWidth={1.75} />
              <p className="text-xs leading-relaxed text-white-warm/80 sm:text-sm">
                60-Day Money-Back Guarantee Available Through the Official
                Website
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
