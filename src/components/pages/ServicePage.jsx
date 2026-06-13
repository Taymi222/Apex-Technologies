import React from 'react';
import ServicesHero from "./Services/ServiceHero";
import ServiceIntro from "./Services/ServiceIntro";
import ServicePillars from "./Services/ServicePillar";
import Footer from "../sections/Footer";


export default function ServicePage() {
  return (
    <div className="bg-[#f7fafc]">
      <ServicesHero />
      <ServiceIntro />
      <ServicePillars />
      <Footer />
    </div>
  );
}
