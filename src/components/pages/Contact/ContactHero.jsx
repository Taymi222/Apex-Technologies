import ContactBg from "../../../assets/contact1.png";

export default function ContactHero() {
  return (
    <section className="relative h-[65vh] min-h-[500px] flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <img
        src={ContactBg}
        alt="Contact ApexTech"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#1e3a5f]/75" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">

        <span
          className="
            uppercase
            tracking-[0.4em]
            text-sm
            font-medium
            text-white/80
          "
        >
          Contact Us
        </span>

        <h1
          className="
            mt-6
            mb-6
            font-playfair
            font-bold
            leading-tight
            text-[clamp(2.5rem,5vw,4.5rem)]
          "
        >
          Let's Talk About Your
          <br />
          Technology Goals
        </h1>

        <p
          className="
            text-lg
            md:text-xl
            text-white/90
            leading-relaxed
            max-w-3xl
            mx-auto
          "
        >
          Whether you need strategic IT consulting, technical
          solutions, or ongoing support, our team is ready to
          help. Tell us about your project and we'll get back
          to you within 48 hours.
        </p>

      </div>
    </section>
  );
}