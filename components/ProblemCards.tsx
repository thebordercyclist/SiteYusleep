import BreathDivider from "./BreathDivider";

const PROBLEMS = [
  "You feel exhausted but your mind stays active at bedtime.",
  "You wake up in the middle of the night and struggle to fall back asleep.",
  "You rely on coffee just to make it through the morning.",
  "You feel like your energy and focus are not what they used to be.",
  "You have tried changing pillows, routines or supplements.",
  "You want a gentler way to support your nightly rest.",
];

export default function ProblemCards() {
  return (
    <section className="bg-white-warm px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-navy-deep sm:text-3xl">
          Does This Sound Familiar?
        </h2>
        <BreathDivider />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((text) => (
            <div
              key={text}
              className="rounded-2xl border border-lavender-light/60 bg-white-warm p-5 shadow-card transition hover:border-lavender-light"
            >
              <p className="text-sm leading-relaxed text-navy-deep/85 sm:text-[0.95rem]">
                {text}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-navy-deep/65 sm:text-base">
          Occasional sleep difficulties can be influenced by stress, routines,
          environment and many other factors. The presentation below explores
          a nighttime support approach that may be worth considering.
        </p>
      </div>
    </section>
  );
}
