"use client";

import { useRef } from "react";
import { PlayCircle, ExternalLink } from "lucide-react";
import NightSky from "./NightSky";
import { AFFILIATE_URL, VSL_POSTER_URL, VSL_VIDEO_URL } from "@/lib/config";
import { track } from "@/lib/tracking";

const firedMarks = { started: false, q1: false, half: false, q3: false, done: false };

export default function VSLSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isConfigured =
    !!VSL_VIDEO_URL && !VSL_VIDEO_URL.startsWith("INSERIR");
  const hasPoster = !!VSL_POSTER_URL && !VSL_POSTER_URL.startsWith("INSERIR");

  function handlePlay() {
    if (!firedMarks.started) {
      firedMarks.started = true;
      track.vslStart();
    }
  }

  function handleTimeUpdate() {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const pct = (v.currentTime / v.duration) * 100;
    if (pct >= 25 && !firedMarks.q1) {
      firedMarks.q1 = true;
      track.vslProgress25();
    }
    if (pct >= 50 && !firedMarks.half) {
      firedMarks.half = true;
      track.vslProgress50();
    }
    if (pct >= 75 && !firedMarks.q3) {
      firedMarks.q3 = true;
      track.vslProgress75();
    }
  }

  function handleEnded() {
    if (!firedMarks.done) {
      firedMarks.done = true;
      track.vslComplete();
    }
  }

  return (
    <section id="vsl" className="relative overflow-hidden bg-night-gradient-soft py-16 text-white-warm sm:py-24">
      <NightSky withMoon={false} />
      <div className="relative mx-auto max-w-4xl px-5 text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          Watch This Short Presentation Before Visiting the Official Website
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white-warm/70 sm:text-base">
          Learn what Yu Sleep is, what is inside the formula and what you
          should consider before deciding whether it is right for you.
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white-warm/10 bg-black/20 shadow-glow">
          <div className="relative aspect-video w-full">
            {isConfigured ? (
              <video
                ref={videoRef}
                controls
                playsInline
                poster={hasPoster ? VSL_POSTER_URL : undefined}
                className="h-full w-full"
                onPlay={handlePlay}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
              >
                <source src={VSL_VIDEO_URL} />
              </video>
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-navy-deep px-6 text-center">
                <PlayCircle className="h-14 w-14 text-lavender-light/70" strokeWidth={1.25} />
                <p className="max-w-sm text-sm text-white-warm/60">
                  Add your VSL video URL to{" "}
                  <code className="rounded bg-white-warm/10 px-1.5 py-0.5">
                    lib/config.ts
                  </code>{" "}
                  to enable playback here.
                </p>
              </div>
            )}
          </div>
        </div>

        <p className="mx-auto mt-5 max-w-xl text-xs leading-relaxed text-white-warm/50">
          This presentation is for informational purposes only and does not
          replace professional medical advice.
        </p>

        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          onClick={() => {
            track.ctaBelowVslClick();
            track.exitToOfficialSite("below_vsl");
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-coral-cta px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-105 sm:text-base"
        >
          Check Current Price and Availability
          <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </div>
    </section>
  );
}
