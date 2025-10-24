import Navigation from "@/components/navigation";
import ServicesSection from "@/components/services-section";
import Footer from "@/components/footer";

export default function Tutoring() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navigation />
      <div className="pt-14">
        <ServicesSection />
      </div>
      <Footer />
    </div>
  );
}