import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import PlacementReportSection from "@/components/PlacementReportSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "DDCET Student Admission Outcomes | Nirmaan Academy",
  alternates: { canonical: "/placement-report" },
  description: "View published DDCET student ranks and admission outcomes by academic year, where verified records are available.",
};

export default function PlacementReportPage() {
  return (
    <>
      <Navbar />
      <div className="pt-16 sm:pt-20">
        <PlacementReportSection />
      </div>
      <Footer />
    </>
  );
}
