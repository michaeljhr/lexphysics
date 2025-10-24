import Navigation from "@/components/navigation";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navigation />
      <div className="pt-14">
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}