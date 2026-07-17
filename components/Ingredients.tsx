import BreathDivider from "./BreathDivider";

const INGREDIENTS = [
  "Tart Cherry Extract",
  "5-HTP",
  "Vitamin B6",
  "Vitamin B2",
  "Magnesium Glycinate",
  "Apigenin",
  "Lemon Balm Extract",
  "L-Theanine",
  "Melatonin",
  "GABA",
];

export default function Ingredients() {
  return (
    <section className="bg-lavender-light/20 px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-2xl font-bold text-navy-deep sm:text-3xl">
          A Look Inside the Formula
        </h2>
        <BreathDivider />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INGREDIENTS.map((name) => (
            <div
              key={name}
              className="rounded-2xl border border-white-warm bg-white-warm p-5 shadow-card"
            >
              <h3 className="text-sm font-semibold text-navy-deep sm:text-base">
                {name}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-navy-deep/65 sm:text-sm">
                Commonly included in nighttime supplements to support
                relaxation and a healthy sleep routine.
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-navy-deep/55">
          Ingredient descriptions are provided for educational purposes and
          do not establish that Yu Sleep will produce a specific result for
          every individual.
        </p>
      </div>
    </section>
  );
}
