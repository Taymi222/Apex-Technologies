import React from 'react';

import ContactHero from "./Contact/ContactHero";
import ContactForm from "./Contact/ContactForm";
import ContactInfo from "./Contact/ContactInfo";
import Footer from "../sections/Footer";

export default function ContactPage() {
  return (
    <>
    <ContactHero />
      <section className="bg-[#f0f2f5] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>

      <Footer />
    </>
  );
}