import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import About from "@/components/sections/About";
import FeaturedMachines from "@/components/sections/FeaturedMachines";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ManufacturingProcess from "@/components/sections/ManufacturingProcess";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Industries from "@/components/sections/Industries";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner from "@/components/sections/CTABanner";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/floating/WhatsAppButton";
import BackToTop from "@/components/floating/BackToTop";
import StickyQuoteButton from "@/components/floating/StickyQuoteButton";
import InquiryPopup from "@/components/floating/InquiryPopup";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustBar />
        <About />
        <FeaturedMachines />
        <WhyChooseUs />
        <ManufacturingProcess />
        <FeaturedProjects />
        <Industries />
        <Testimonials />
        <CTABanner />
        <FAQ />
        <Contact />
      </main>
      <Footer />

      {/* Floating widgets */}
      <WhatsAppButton />
      <BackToTop />
      <StickyQuoteButton />
      <InquiryPopup />
    </div>
  );
}
