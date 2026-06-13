import servicesBg from "../../../assets/services/services1.jpg";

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
          backgroundImage: `url(${servicesBg})`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative z-10 px-6">
        <p
          className="
            uppercase
            tracking-[0.3em]
            text-white/70
            mb-4
          "
        >
          Our Services
        </p>

        <h1
          className="
          
            font-playfair
            uppercase
            font-bold
            text-white
            leading-tight
            text-[clamp(3rem,6vw,5.5rem)]
          "
        >
          Integrated Technology
          <br />
          Solutions for Modern
          <br />
          Businesses
        </h1>
      </div>
    </section>
  );
}