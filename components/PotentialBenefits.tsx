import { Wind, ListChecks, Droplet, Sunrise } from "lucide-react";
import BreathDivider from "./BreathDivider";

const BENEFITS = [
  {
    icon: Wind,
    title: "Nighttime Relaxation",
    text: "Designed to support a calmer transition from a busy day into your nighttime routine.",
  },
  {
    icon: ListChecks,
    title: "Sleep Routine Support",
    text: "Combines ingredients commonly used in supplements intended to support sleep quality.",
  },
  {
    icon: Droplet,
    title: "Convenient Liquid Format",
    text: "The liquid dropper format may be convenient for people who prefer not to take traditional capsules.",
  },
  {
    icon: Sunrise,
    title: "Morning Readiness",
    text: "Better sleep habits may contribute to improved morning energy, focus and overall wellbeing.",
  },
];

export default function PotentialBenefits() {
  return (
    <section className="bg-white-warm px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-navy-deep sm:text-3xl">
          Why Some Adults Are Considering Yu Sleep
        </h2>
        <BreathDivider />

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="flex gap-4 rounded-2xl border border-lavender-light/50 p-5"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-teal-trust/10">
                <Icon className="h-5 w-5 text-teal-trust" strokeWidth={1.75} />
              </span>
              <div>
                <h3 className="font-semibold text-navy-deep">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-navy-deep/70">
                  {text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
