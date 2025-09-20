import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Creators from "@/components/Creators";
import Tippers from "@/components/Tippers";
import Technology from "@/components/Technology";
import Community from "@/components/Community";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <HowItWorks />
        <Creators />
        <Tippers />
        <Technology />
        <Community />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
