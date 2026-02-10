import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProductsSection from "@/components/ProductsSection";
import CertificatesSection from "@/components/CertificatesSection";
import DealerCTA from "@/components/DealerCTA";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import CTABanner from "@/components/CTABanner";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen">
    <TopBar />
    <Navbar />
    <HeroSection />
    <AboutSection />
    <ProductsSection />
    <CertificatesSection />
    <DealerCTA />
    <ServicesSection />
    <ContactSection />
    <CTABanner />
    <Footer />
  </div>
);

export default Index;
