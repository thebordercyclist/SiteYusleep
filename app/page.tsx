import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemCards from "@/components/ProblemCards";
import VSLSection from "@/components/VSLSection";
import ProductOverview from "@/components/ProductOverview";
import Ingredients from "@/components/Ingredients";
import PotentialBenefits from "@/components/PotentialBenefits";
import ProsAndConsiderations from "@/components/ProsAndConsiderations";
import MedicalGuidance from "@/components/MedicalGuidance";
import GuaranteeSection from "@/components/GuaranteeSection";
import VerdictSection from "@/components/VerdictSection";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyMobileCTA from "@/components/StickyMobileCTA";
import { SITE_URL } from "@/lib/config";

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Yu Sleep Review: Ingredients, Benefits and Important Considerations",
  description:
    "An independent review of Yu Sleep covering ingredients, potential benefits and important considerations.",
  author: { "@type": "Organization", name: "Independent Yu Sleep Review" },
  publisher: { "@type": "Organization", name: "Independent Yu Sleep Review" },
  mainEntityOfPage: SITE_URL,
  dateModified: new Date().toISOString().slice(0, 10),
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Header />
      <Hero />
      <ProblemCards />
      <VSLSection />
      <ProductOverview />
      <Ingredients />
      <PotentialBenefits />
      <ProsAndConsiderations />
      <MedicalGuidance />
      <GuaranteeSection />
      <VerdictSection />
      <FAQ />
      <FinalCTA />
      <Footer />
      <StickyMobileCTA />
    </main>
  );
}
