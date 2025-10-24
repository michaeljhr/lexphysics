import { lazy, Suspense } from "react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import Footer from "@/components/footer";

const TestimonialsSection = lazy(() => import("@/components/testimonials-section"));

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans smooth-scroll">
      <Navigation />
      <HeroSection />
      <Suspense fallback={<div className="py-24"></div>}>
        <TestimonialsSection />
      </Suspense>
      <Footer />
    </div>
  );
}
