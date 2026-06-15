// src/pages/Home.jsx
import HeroSection from "../sections/Hero";
import MissionSection from "../sections/Values";
import AboutSection from "../sections/About";
import ServicesSection from "../sections/Services";
import ProjectsSection from "../sections/Project";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import FAQ from "../sections/FAQ";



export default function Home() {
  return (
    <div>
      <HeroSection />
      <MissionSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <Contact />
      <FAQ />
      <Footer />
    </div>
  );
}

