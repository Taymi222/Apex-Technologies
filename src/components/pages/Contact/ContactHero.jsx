import ContactBg from "../../../assets/contact1.png";

export default function ContactHero() {
  return (
    <section
      className="
        relative
        h-[70vh]
        flex
        items-center
        justify-center
        text-center
        overflow-hidden
      "
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${ContactBg})`,
        }}
      />

      {/* Overlay */}
     <div className="absolute inset-0 bg-black/53" />

      {/* Content */}
      <div className="relative z-10 px-6 max-w-4xl mx-auto">

        <h1
          className="
            font-playfair
            font-bold
            text-white
            leading-tight
            mt-4
            mb-4
            text-[clamp(2.5rem,5vw,5rem)]
          "
        >
          Contact Us
        </h1>

        <p
          className="
            text-white/90
            leading-relaxed
            mx-auto
            max-w-3xl
            text-[clamp(1rem,1.8vw,1.25rem)]
          "
        >
          Whether you need strategic IT consulting, technical
          solutions, or ongoing support, our team is ready to
          help.
        </p>

      </div>
    </section>
  );
}