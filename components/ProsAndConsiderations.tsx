import { Check, AlertCircle } from "lucide-react";
import BreathDivider from "./BreathDivider";

const PROS = [
  "Liquid dropper format",
  "Combination of several nighttime-support ingredients",
  "Low-dose melatonin compared with some high-dose products",
  "Multiple package options on the official website",
  "60-day refund policy advertised by the seller",
];

const CONSIDERATIONS = [
  "Individual results can vary",
  "It is not intended to diagnose or treat a medical condition",
  "Some ingredients may interact with medications",
  "Pregnant or nursing individuals should consult a healthcare professional",
  "People using antidepressants, sedatives or other medications should seek professional guidance",
  "Pricing, shipping and availability should be confirmed on the official website",
];

export default function ProsAndConsiderations() {
  return (
    <section className="bg-lavender-light/20 px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-navy-deep sm:text-3xl">
          Yu Sleep: Pros and Considerations
        </h2>
        <BreathDivider />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white-warm p-6 shadow-card">
            <h3 className="font-semibold text-teal-trust">
              Potential Advantages
            </h3>
            <ul className="mt-4 space-y-3">
              {PROS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-navy-deep/80">
                  <Check className="mt-0.5 h-4 w-4 flex-none text-teal-trust" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-white-warm p-6 shadow-card">
            <h3 className="font-semibold text-gold-soft">
              Important Considerations
            </h3>
            <ul className="mt-4 space-y-3">
              {CONSIDERATIONS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-navy-deep/80">
                  <AlertCircle className="mt-0.5 h-4 w-4 flex-none text-gold-soft" strokeWidth={2} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
