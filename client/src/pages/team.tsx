import Navigation from "@/components/navigation";
import TeamSection from "@/components/team-section";
import Footer from "@/components/footer";

export default function Team() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navigation />
      <div className="pt-16">
        <TeamSection />
      </div>
      <Footer />
    </div>
  );
}