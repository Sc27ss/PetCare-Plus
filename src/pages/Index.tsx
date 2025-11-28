import Hero from "@/components/Hero";
import WhatsAppButton from "@/components/WhatsAppButton";
import StatsCounter from "@/components/StatsCounter";
import Services from "@/components/Services";
import VirtualDiagnostic from "@/components/VirtualDiagnostic";
import Gallery from "@/components/Gallery";
import Adoptions from "@/components/Adoptions";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen">
      <Hero />
      <StatsCounter />
      <Services />
      <VirtualDiagnostic />
      <Gallery />
      <Adoptions />
      <Testimonials />
      <Footer />
      <WhatsAppButton />
    </main>
  );
};

export default Index;
