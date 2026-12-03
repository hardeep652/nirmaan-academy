import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Nirmaan Academy | Ahmedabad",
  alternates: { canonical: "/contact" },
  description: "Get in touch with Nirmaan Academy for admission inquiries, DDCET coaching details, and more.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <div className="pt-16 sm:pt-20">
        <ContactSection />
      </div>
      <Footer />
    </>
  );
}
