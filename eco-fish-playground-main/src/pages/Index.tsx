import Navbar from "@/components/Navbar";
import TrendingBar from "@/components/TrendingBar";
import HeroSection from "@/components/HeroSection";
import ProfessorSection from "@/components/ProfessorSection";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import NewsSection from "@/components/NewsSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <TrendingBar />
    <HeroSection />
    <ProfessorSection />
    <AboutSection />
    <StatsSection />
    <NewsSection />
    <Footer />
  </div>
);

export default Index;
