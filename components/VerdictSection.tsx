import { ExternalLink } from "lucide-react";
import { AFFILIATE_URL } from "@/lib/config";
import BreathDivider from "./BreathDivider";

export default function VerdictSection() {
  return (
    <section className="bg-white-warm px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-bold text-navy-deep sm:text-3xl">
          Is Yu Sleep Worth Considering?
        </h2>
        <BreathDivider />

        <p className="mt-2 text-sm leading-relaxed text-navy-deep/75 sm:text-base">
          Yu Sleep may be worth reviewing if you are looking for a liquid
          nighttime supplement containing a combination of botanical
          ingredients, minerals, amino acids and low-dose melatonin. It may
          not be suitable for everyone, and no supplement can guarantee the
          same result for every person.
        </p>
        <p className="mt-4 text-sm leading-relaxed text-navy-deep/75 sm:text-base">
          The best next step is to watch the complete presentation, review
          the current ingredient label and evaluate the seller&apos;s
          pricing, shipping and refund terms.
        </p>

        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-coral-cta px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-105 sm:text-base"
        >
          Visit the Official Yu Sleep Website
          <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
        </a>
        <p className="mt-3 text-xs text-navy-deep/50">
          You will be redirected to the official seller&apos;s website.
        </p>
      </div>
    </section>
  );
}
