export default function AboutHow() {
  return (
    <section className="bg-[#f7fafc] py-20 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Visual Card */}
        <div className="flex justify-center lg:justify-start">

          <div
            className="
              w-full
              max-w-[500px]
              h-[500px]
              bg-[#3E99DE]
              rounded-tl-[180px]
              rounded-tr-[28px]
              rounded-br-[28px]
              rounded-bl-[28px]
              shadow-xl
              flex
              items-center
              justify-center
            "
          >
            <div className="text-center px-8">

              <h3
                className="
                  text-white
                  font-bold
                  text-5xl
                  mb-4
                "
              >
                Innovation
              </h3>

              <p
                className="
                  text-white/90
                  text-lg
                  leading-relaxed
                  max-w-xs
                  mx-auto
                "
              >
                Building smarter technology solutions that
                help businesses adapt, scale, and thrive in
                an increasingly digital world.
              </p>

            </div>
          </div>

        </div>

        {/* Right Content */}
        <div>

          <h2
            className="
              text-slate-900
              font-bold
              leading-tight
              mb-8
              text-[clamp(2rem,4vw,3.5rem)]
            "
          >
            How We Create Value
          </h2>

          <p
            className="
              text-slate-600
              text-xl
              leading-relaxed
              mb-10
            "
          >
            At ApexTech, we help organizations leverage
            technology as a competitive advantage. Through
            strategic consulting, technical solutions, and
            managed IT services, we design systems that
            improve efficiency, strengthen security, and
            support long-term business growth.
          </p>

          <h3
            className="
              text-slate-900
              font-bold
              mb-6
              text-[clamp(1.4rem,2vw,2rem)]
            "
          >
            Technology That Works for Business
          </h3>

          <p
            className="
              text-slate-600
              text-lg
              leading-relaxed
              mb-10
            "
          >
            Success isn't defined by technology alone —
            it's defined by the outcomes it creates. We
            focus on building reliable, scalable, and
            practical solutions that help businesses
            operate confidently, adapt to change, and
            achieve measurable results.
          </p>

          {/* Value Statement */}
          <div className="border-l-4 border-[#3E99DE] pl-6">

            <h4
              className="
                text-[#3E99DE]
                font-bold
                text-3xl
                mb-2
              "
            >
              Excellence
            </h4>

            <p className="text-slate-500 leading-relaxed">
              Driven by quality, innovation, and continuous
              improvement in every solution we deliver.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}