import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans smooth-scroll">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <Footer />
    </div>
  );
}
