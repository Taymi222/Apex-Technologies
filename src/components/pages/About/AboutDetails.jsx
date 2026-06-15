
import About2 from "../../../assets/about/about2.png";


export default function AboutDetails() {
  return (
    <section className="bg-[#ffffff] py-18 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-9 lg:gap-12 items-center">

        {/* Left Content */}
        <div>

          <h2
            className="
              font-playfair
              font-bold
              text-[#3E99DE]
              leading-tight
              mb-8
              uppercase
              text-[clamp(1rem,2.8vw,3.5rem)]
            "
          >
            Decades Of Technology Expertise In Business
          </h2>

          <p
            className="
              text-slate-600
              leading-relaxed
              text-xl
              mb-9
            "
          >
            At ApexTech, we combine technical expertise,
            strategic thinking, and industry best practices
            to help organizations navigate an increasingly
            digital world. Our team works closely with
            businesses to design, implement, and support
            technology solutions that improve efficiency,
            strengthen security, and create long-term value.
          </p>

          {/* Highlighted Quote */}
          <div
            className="
              border-l-4
              border-[#3E99DE]
              pl-6
            "
          >
            <p
              className="
                
                text-slate-500
                leading-relaxed
                text-xl
              "
            >
              Since our inception, we have remained committed
              to delivering reliable technology services,
              practical business solutions, and measurable
              outcomes. From strategic consulting and
              infrastructure modernization to managed IT
              support, our focus has always been helping
              clients achieve their goals through smarter
              technology.
            </p>
          </div>

        </div>

        {/* Right Image */}
        <div>
          <img
            src={About2}
            alt="ApexTech Team"
            className="
              w-full
              h-[550px]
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




