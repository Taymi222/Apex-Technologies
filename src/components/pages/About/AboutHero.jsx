import AboutBg from "../../../assets/about/about.png";

export default function ServicesHero() {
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
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${AboutBg})`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/53" />

      {/* Content */}
      <div className="relative z-10 px-6">
        <p
          className="
            uppercase
            tracking-[0.3em]
            text-white/70
            mb-4
            text-[clamp(0.75rem,1.55vw,1.75rem)]
          "
        >
          About Us
        </p>

        <h1
          className="
          
            font-playfair
            text-center
            uppercase
            font-bold
            text-white
            leading-tight
            text-[clamp(1.5rem,3.7vw,3.9rem)]
          "
        >
        
          Empowering Businesses Through 
          <br />
          Technology Excellence
        </h1>
      </div>
    </section>
  );
}