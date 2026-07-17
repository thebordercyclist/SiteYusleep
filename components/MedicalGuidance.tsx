import { Stethoscope } from "lucide-react";
import BreathDivider from "./BreathDivider";

const REASONS = [
  "You currently use prescription medications.",
  "You are pregnant or nursing.",
  "You have a diagnosed sleep disorder.",
  "You have a chronic medical condition.",
  "You are considering giving the product to anyone under 18.",
  "You frequently experience severe or persistent sleep problems.",
];

export default function MedicalGuidance() {
  return (
    <section className="bg-white-warm px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-navy-deep/5">
          <Stethoscope className="h-6 w-6 text-navy-deep/70" strokeWidth={1.75} />
        </span>
        <h2 className="mt-4 text-2xl font-bold text-navy-deep sm:text-3xl">
          Speak With a Healthcare Professional Before Use If…
        </h2>
        <BreathDivider />

        <ul className="mx-auto mt-6 grid max-w-xl gap-3 text-left sm:grid-cols-2">
          {REASONS.map((r) => (
            <li
              key={r}
              className="rounded-xl border border-navy-deep/10 px-4 py-3 text-sm text-navy-deep/75"
            >
              {r}
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-7 max-w-xl rounded-xl bg-gold-soft/15 p-4 text-sm font-medium text-navy-deep/80">
          Persistent sleep difficulties may require evaluation by a qualified
          healthcare professional.
        </p>
      </div>
    </section>
  );
}
