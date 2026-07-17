const POLICY_LINKS = [
  { label: "Affiliate Disclosure", href: "#affiliate-disclosure" },
  { label: "Medical Disclaimer", href: "#affiliate-disclosure" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Contact", href: "mailto:contact@your-domain-here.com" },
  {
    label: "Do Not Sell or Share My Personal Information",
    href: "/do-not-sell",
  },
  { label: "Cookie Preferences", href: "#cookie-preferences" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep px-5 py-14 text-white-warm/70">
      <div className="mx-auto max-w-4xl">
        <nav
          aria-label="Legal and policy links"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs"
        >
          {POLICY_LINKS.map((l) => (
            <a key={l.label} href={l.href} className="underline-offset-4 hover:underline">
              {l.label}
            </a>
          ))}
        </nav>

        <div
          id="affiliate-disclosure"
          className="mt-8 space-y-4 rounded-2xl border border-white-warm/10 p-5 text-xs leading-relaxed sm:p-6"
        >
          <p>
            <strong className="text-white-warm/90">Affiliate Disclosure:</strong>{" "}
            This website contains affiliate links. If you make a purchase
            through one of these links, we may receive compensation at no
            additional cost to you. This website is not owned, operated or
            endorsed by the manufacturer of Yu Sleep.
          </p>
          <p>
            <strong className="text-white-warm/90">FDA Disclaimer:</strong>{" "}
            These statements have not been evaluated by the Food and Drug
            Administration. This product is not intended to diagnose, treat,
            cure or prevent any disease.
          </p>
          <p>
            The information on this website is provided for educational
            purposes only and is not a substitute for medical advice,
            diagnosis or treatment. Consult a qualified healthcare
            professional before starting any dietary supplement, especially
            if you have a medical condition or use medication.
          </p>
          <p>
            Individual results may vary. Testimonials and experiences, when
            presented with authorization, do not represent guaranteed or
            typical results.
          </p>
          <p>
            ClickBank is the retailer of products on this website.
            CLICKBANK&reg; is a registered trademark of Click Sales, Inc.
            ClickBank&apos;s role as retailer does not constitute an
            endorsement of any product, statement or opinion.
          </p>
        </div>

        <p className="mt-8 text-center text-[11px] text-white-warm/40">
          &copy; {new Date().getFullYear()} Independent Yu Sleep Review. All
          rights reserved.
        </p>
      </div>
    </footer>
  );
}
