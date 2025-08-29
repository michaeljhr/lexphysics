import Navigation from "@/components/navigation";
import ServicesSection from "@/components/services-section";
import Footer from "@/components/footer";

export default function Tutoring() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navigation />
      <div className="pt-16">
        <ServicesSection />
      </div>
      <Footer />
    </div>
  );
}