import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsStrip from "@/components/StatsStrip";
import WhyChooseUs from "@/components/WhyChooseUs";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaBanner from "@/components/CtaBanner";
import SuccessJourneySection from "@/components/SuccessJourneySection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="pt-16 sm:pt-20">
        <HeroSection />
        <StatsStrip />
        <WhyChooseUs />
        <ResultsSection />
        <TestimonialsSection />
        <CtaBanner />
        <SuccessJourneySection />
      </div>
      <Footer />
    </>
  );
}
