import { ChevronDown } from "lucide-react";
import heroBg from "../../assets/hero.PNG";


export default function HeroSection() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });  
  };

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden"
      style={{
        marginTop: "72px",               /* matches navbar h-[72px] exactly */
        height: "calc(100vh - 72px)",    /* fills remaining screen perfectly */
      }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat blur-sm"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

   
      <div className="absolute inset-0 bg-black/55" />

      {/* Content — vertically + horizontally centered */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">

          {/* Heading */}
          <h1
            className="font-bold font-weight-800 uppercase text-white mb-3 leading-[1.08] tracking-tight font-playfair "
            style={{
              fontSize: "clamp(2.5rem, 5vw, 5rem)",//i'll atill spread this with the font
            }}
          >
            Smart IT Solutions,
            <br />
            Expert Consulting,
            <br />
            and Managed Services
          </h1>

          {/* Subtitle */}
          <p
            className="text-white/80 max-w-2xl leading-relaxed mb-8"
            style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.2rem)" }}
          >
            We partner with businesses to optimize technology, manage risk, and
            build resilient IT infrastructure, from consulting to full-scale
            managed solutions.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4">

            {/* Left — white */}
            <button
              onClick={() => scrollToSection("contact")}
              className="bg-white hover:bg-[#3E99DE] text-[#1E60E2] hover:text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.03] whitespace-nowrap"
              style={{
                fontSize: "clamp(0.875rem, 1.4vw, 1rem)",
                padding: "clamp(0.75rem, 1.5vw, 1rem) clamp(1.8rem, 3.5vw, 2.5rem)",
              }}
            >
              Request a Consultation
            </button>

            {/* Right — blue */}
            <button
              onClick={() => scrollToSection("services")}
              className="bg-[#3E99DE] hover:bg-[#1e3a5f] text-white font-bold rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.03] whitespace-nowrap"
              style={{
                fontSize: "clamp(0.875rem, 1.4vw, 1rem)",
                padding: "clamp(0.75rem, 1.5vw, 1rem) clamp(1.8rem, 3.5vw, 2.5rem)",
              }}
            >
              Our Services
            </button>

          </div>
        </div>
      </div>

      {/* Scroll chevron */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10">
          <button
            onClick={() => scrollToSection("services")}
            aria-label="Scroll down"
            className="group"
          >
            <ChevronDown
              size={40}
              strokeWidth={4}
              className="text-white animate-bounce"//this should be clickable and lead to a page maybe services.jsx
            />
          </button>
        </div>
    </section>
  );
}