import BreathDivider from "./BreathDivider";

export default function ProductOverview() {
  return (
    <section className="bg-white-warm px-5 py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-bold text-navy-deep sm:text-3xl">
            What Is Yu Sleep?
          </h2>
          <BreathDivider className="justify-start pl-0" tone="light" />
          <p className="mt-2 text-sm leading-relaxed text-navy-deep/80 sm:text-base">
            Yu Sleep is a liquid dietary supplement created to support
            relaxation, sleep quality and a more consistent nighttime
            routine. According to the official product presentation, the
            formula combines botanical extracts, amino acids, minerals,
            vitamins and a low amount of melatonin.
          </p>
          <p className="mt-5 rounded-xl bg-lavender-light/30 p-4 text-xs leading-relaxed text-navy-deep/65">
            Product information is based on materials provided by the
            manufacturer. Formulas and availability may change. Always verify
            the current label on the official website.
          </p>
        </div>

        <div className="order-1 mx-auto md:order-2">
          <div className="relative flex aspect-square w-full max-w-sm items-center justify-center rounded-3xl bg-gradient-to-b from-lavender-light/40 to-teal-trust/10">
            <svg viewBox="0 0 160 200" className="h-3/4" aria-hidden="true">
              <rect x="55" y="30" width="50" height="140" rx="10" fill="#182445" />
              <rect x="63" y="10" width="34" height="26" rx="6" fill="#10182F" />
              <rect x="60" y="70" width="40" height="60" rx="4" fill="#DCD8F4" opacity="0.85" />
              <rect x="66" y="82" width="28" height="4" fill="#8275C7" opacity="0.8" />
              <rect x="66" y="90" width="20" height="4" fill="#8275C7" opacity="0.6" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
