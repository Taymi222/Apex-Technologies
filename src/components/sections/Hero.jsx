import { ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBg from "../../assets/hero1.png";
import { motion } from "framer-motion";

export default function HeroSection() {
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="
        relative
        w-full
        overflow-hidden
        mt-[72px]
        h-[calc(100vh-72px)]
      "
    >
      {/* Background Image */}
      <img
        src={heroBg}
        alt="ApexTech Hero"
        className="
          absolute
          inset-0
          w-full
          h-full
          object-cover
          
        "
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div
        className="
          relative
          z-10
          h-full
          flex
          flex-col
          items-center
          justify-center
          text-center
          px-4
          sm:px-6
          lg:px-8
        "
      >
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">

          {/* Heading */}
          <motion.h1
            className="font-playfair font-bold uppercase text-white mb-4 leading-[1.08] tracking-tight text-[clamp(2.5rem,5vw,5rem)]"

            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8}}
          >
            Smart IT Solutions,
            <br />
            Expert Consulting,
            <br />
            and Managed Services
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-white/80 max-w-2xl leading-relaxed mb-8 text-[clamp(0.95rem,1.8vw,1.2rem)]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
            duration: 0.5,
            delay: 0.25,
            }}
          >
            We partner with businesses to optimize technology,
            manage risk, and build resilient IT infrastructure,
            from consulting to full-scale managed solutions.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className="flex flex-col sm:flex-row items-center gap-4"
          
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
          >

            {/* Consultation Button */}
            <button
              onClick={() => navigate("/contact")}
              className="
                bg-white
                hover:bg-[#3E99DE]
                text-[#3E99DE]
                hover:text-white
                font-bold
                rounded-full
                shadow-lg
                hover:shadow-xl
                transition-all
                duration-200
                hover:scale-[1.03]
                whitespace-nowrap
                px-8
                py-4
              "
            >
              Request a Consultation
            </button>

            {/* Services Page Button */}
            <button
              onClick={() => navigate("/services")}
              className="
                bg-[#3E99DE]
                hover:bg-[#1e3a5f]
                text-white
                font-bold
                rounded-full
                shadow-lg
                hover:shadow-xl
                transition-all
                duration-200
                hover:scale-[1.03]
                whitespace-nowrap
                px-8
                py-4
              "
            >
              Our Services
            </button>

          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="
          absolute
          bottom-4
          left-1/2
          -translate-x-1/2
          z-10
        "
      >
        <button
          onClick={() => scrollToSection("about")}
          aria-label="Scroll down"
          className="group"
        >
          <ChevronDown
            size={40}
            strokeWidth={4}
            className="text-white animate-bounce"
          />
        </button>
      </div>
    </section>
  );
}