import { ChevronDown } from "lucide-react";
import BreathDivider from "./BreathDivider";

const FAQS: { q: string; a: string }[] = [
  {
    q: "What is Yu Sleep?",
    a: "Yu Sleep is a liquid dietary supplement combining botanical extracts, amino acids, minerals, vitamins and a low amount of melatonin, intended to support a nighttime relaxation routine.",
  },
  {
    q: "Is Yu Sleep a medication?",
    a: "No. Yu Sleep is marketed as a dietary supplement, not a medication. It is not intended to diagnose, treat, cure or prevent any disease.",
  },
  {
    q: "Does Yu Sleep contain melatonin?",
    a: "Yes, the manufacturer states the formula includes a low dose of melatonin alongside other botanical and amino acid ingredients.",
  },
  {
    q: "How should I use the product?",
    a: "Usage instructions are provided by the manufacturer on the product label and official website. Always follow the current label directions.",
  },
  {
    q: "How quickly should I expect results?",
    a: "Results vary from person to person. The manufacturer provides its own usage recommendations, but no specific timeline can be guaranteed.",
  },
  {
    q: "Can Yu Sleep interact with medications?",
    a: "Some ingredients may interact with prescription medications, including sedatives or antidepressants. Speak with a healthcare professional before use if this applies to you.",
  },
  {
    q: "Where can I buy Yu Sleep?",
    a: "Yu Sleep is sold through the official website and processed by ClickBank, the retailer of record. This review page does not sell or ship the product directly.",
  },
  {
    q: "Is there a money-back guarantee?",
    a: "The official website currently advertises a 60-day refund policy. Refund terms are controlled exclusively by the seller and ClickBank.",
  },
  {
    q: "Is this the official Yu Sleep website?",
    a: "No. This is an independent informational and review website. Product purchases, payments, shipping and refunds are handled by the official seller and ClickBank.",
  },
  {
    q: "Does this website receive a commission?",
    a: "Yes. This page contains affiliate links and may receive compensation if you purchase through them, at no additional cost to you.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-lavender-light/20 px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-2xl font-bold text-navy-deep sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <BreathDivider />

        <div className="mt-6 divide-y divide-navy-deep/10 rounded-2xl bg-white-warm shadow-card">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group px-5 py-4 sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-navy-deep marker:content-none sm:text-base">
                {q}
                <ChevronDown
                  className="h-4 w-4 flex-none text-lavender transition group-open:rotate-180"
                  strokeWidth={2}
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-navy-deep/70">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
