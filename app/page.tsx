import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import ProblemSection from "@/components/landing/ProblemSection";
import ProductSection from "@/components/landing/ProductSection";
import HowItWorks from "@/components/landing/HowItWorks";
import UseCases from "@/components/landing/UseCases";
import TrustSection from "@/components/landing/TrustSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="relative">
      <div className="absolute inset-0 -z-10">
        <Hero />
      </div>
      <div className="relative z-10">
        <Header />
        <div className="pt-4">
          <div className="h-screen flex items-center justify-center">
            {/* Hero content will be positioned here */}
          </div>
        </div>
        <div style={{ backgroundColor: "#F9FAFB" }}>
          <ProblemSection />
          <ProductSection />
          <HowItWorks />
          <UseCases />
          <TrustSection />
          <CTASection />
          <Footer />
        </div>
      </div>
    </main>
  );
}
