import SlideLeft from "../../animations/SlideLeft";
import SlideRight from "../../animations/SlideRight";

export default function AboutHow() {
  return (
    <section className="bg-[#f7fafc] py-16 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Visual Card */}
        <SlideLeft>
        <div className="order-2 lg:order-1 flex justify-center lg:justify-start">

          <div
            className="
              w-full
              max-w-[500px]
              h-[500px]
              bg-[#1e3a5f]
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
                  font-playfair
                  text-white
                  font-bold
                  text-4xl
                  leading-tight
                  mt-4
                  mb-8
                "
              >
                Technology Solutions
                <br />
                That Drive Results
              </h3>

              <div className="space-y-4 text-white/90 text-lg">
                <p>✓ Strategic Consulting</p>
                <p>✓ Technical Solutions</p>
                <p>✓ Managed IT Services</p>
              </div>

            </div>
          </div>

        </div>
        </SlideLeft>

        {/* Right Content */}
        <SlideRight>
        <div className="order-1 lg:order-2"> 

          <h2
            className="
              font-playfair
              text-[#3E99DE]
              font-bold
              leading-tight
              mt-3
              mb-6
              text-4xl
              uppercase
            "
          >
            Our Approach to Technology Excellence
          </h2>
 
          <p
            className="
              text-slate-600
              text-lg
              leading-relaxed
              mb-6
            "
          >
            At ApexTech, we help organizations leverage
            technology as a competitive advantage. Through
            strategic consulting, technical solutions, and
            managed IT services, we design systems that
            improve efficiency, strengthen security, and
            support sustainable business growth.
          </p>

          <p
            className="
              text-slate-600
              text-lg
              leading-relaxed
              mb-8
            "
          >
            We believe technology should do more than support
            daily operations—it should create opportunities.
            That's why every solution we deliver is tailored
            to business goals, built for scalability, and
            designed to generate measurable value.
          </p>

          <div className="border-l-4 border-[#3E99DE] pl-4">

            <h3
              className="
                text-[#3E99DE]
                font-bold
                text-xl
                mb-2
              "
            >
              Excellence Through Partnership
            </h3>

            <p className="text-slate-500 leading-relaxed">
              We work closely with our clients to understand
              their challenges, align technology with strategy,
              and deliver solutions that create lasting impact.
            </p>

          </div>

        </div>
        </SlideRight>
      </div>
    </section>
  );
}