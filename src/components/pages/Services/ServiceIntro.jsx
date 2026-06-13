import servicesImg from "../../../assets/services/services2.jpg";

export default function ServiceIntro() {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Content */}
        <div>

         <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-[#3E99DE] leading-tight mb-8 mt-0 tracking-tight max-w-lg font-playfair">
              Strategic Consulting &amp; Solutions
            </h2>
          <p
            className="
              text-slate-600
              leading-relaxed
              text-xl
              mb-10
            "
          >
            ApexTech helps organizations leverage technology
            as a strategic asset. From IT consulting and
            infrastructure planning to managed services and
            technical support, we deliver solutions that
            improve efficiency, strengthen security, and
            support sustainable growth.
          </p>

          {/* Highlighted Quote */}
          <div
            className="
              border-l-4
              border-[#3E99DE]
              pl-8
              mb-10
            "
          >
            <p
              className="
                italic
                text-slate-500
                leading-relaxed
                text-xl
              "
            >
              Whether you're modernizing your infrastructure,
              improving operational efficiency, securing your
              systems, or scaling your technology environment,
              our team provides the expertise and support
              needed to achieve measurable business outcomes.
            </p>
          </div>

          {/* CTA */}
          <button
            className="
              bg-[#3E99DE]
              hover:bg-[#1e3a5f]
              text-white
              font-semibold
              px-10
              py-4
              rounded-full
              transition-all
              duration-300
              hover:scale-105
            "
          >
            Explore Our Capabilities
          </button>

        </div>

        {/* Right Image */}
        <div>
          <img
            src={servicesImg}
            alt="ApexTech Services"
            className="
              w-full
              h-[650px]
              object-cover
              rounded-[24px]
              shadow-lg
            "
          />
        </div>

      </div>
    </section>
  );
}