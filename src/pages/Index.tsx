import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DestinationsSection from "@/components/DestinationsSection";
import ExperiencesSection from "@/components/ExperiencesSection";
import StoriesSection from "@/components/StoriesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <DestinationsSection />
      <ExperiencesSection />
      <StoriesSection />
      <Footer />
    </main>
  );
};

export default Index;
