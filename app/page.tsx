import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandMarquee from "@/components/BrandMarquee";
import Features from "@/components/Features";
import SectionDivider from "@/components/SectionDivider";
import HowItWorks from "@/components/HowItWorks";
import DashboardPreview from "@/components/DashboardPreview";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ChatbotButton from "@/components/ChatbotButton";

export default function Home() {
  return (
    <div className="page-enter flex flex-col flex-1">
      <Navbar />
      <main>
        <Hero />
        <BrandMarquee />
        <SectionDivider />
        <Features />
        <SectionDivider />
        <HowItWorks />
        <SectionDivider />
        <DashboardPreview />
        <SectionDivider />
        <Pricing />
        <SectionDivider />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
      <ChatbotButton />
    </div>
  );
}
