import { BadgeCheck, ExternalLink } from "lucide-react";
import { AFFILIATE_URL } from "@/lib/config";

export default function GuaranteeSection() {
  return (
    <section className="bg-navy-deep px-5 py-16 text-white-warm sm:py-20">
      <div className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-white-warm/10 bg-white-warm/5 p-8 text-center sm:p-12">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-soft/15">
          <BadgeCheck className="h-8 w-8 text-gold-soft" strokeWidth={1.5} />
        </span>
        <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
          60-Day Refund Policy Advertised by the Official Seller
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white-warm/70 sm:text-base">
          The official Yu Sleep website currently advertises a 60-day
          money-back guarantee. Refund eligibility, deadlines and procedures
          are controlled exclusively by the seller and ClickBank. Review the
          official terms before ordering.
        </p>
        <a
          href={AFFILIATE_URL}
          target="_blank"
          rel="noopener noreferrer nofollow sponsored"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-coral-cta px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-105 sm:text-base"
        >
          View the Official Offer
          <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </div>
    </section>
  );
}
