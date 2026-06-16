import consultant from "../../../assets/about/consultant.png";
import engineer from "../../../assets/about/engineer.png";
import analyst from "../../../assets/about/analyst.png";
import FadeUp from "../../animations/FadeUp";

const team = [
  {
    role: "IT Infrastructure Engineer",
    bio: "Highly trained and certified in network architecture, server management, and cloud deployments.",
    img: engineer,
  },
  {
    role: "Cybersecurity Analyst",
    bio: "Specializing in threat detection, penetration testing, and enterprise security compliance.",
    img: analyst,
  },
  {
    role: "IT Consultant",
    bio: "Ensuring all projects align with client goals, industry best practices, and technology standards.",
    img: consultant,
  },
];

function TeamCard({ role, bio, img }) {
  return (
    <div
      className="
        bg-[#f7fafc]
        rounded-2xl
        p-8.5
        hover:shadow-lg
        transition-all
        duration-300
      "
    >
      {/* Image */}
      <img
        src={img}
        alt={role}
       className="w-full h-72 object-cover object-top rounded-xl "/>

      {/* Content */}
      <div className="text-center">
        <h3
          className="
            text-2xl
            font-bold
            text-slate-900
            mb-3
            font-playfair
          "
        >
          {role}
        </h3>

        <p
          className="
            text-slate-500
            leading-relaxed
          "
        >
          {bio}
        </p>
      </div>
    </div>
  );
}

export default function AboutTeam() {
  return (
    <section className="bg-white py-10 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          

          <h2
            className="
              font-playfair
              font-bold
              text-[#3E99DE]
              text-4xl
              mt-3
              uppercase
              
            "
          >
            The Professionals Behind ApexTech
          </h2>
        </div>

        {/* Team Grid */}
        <FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <TeamCard
              key={index}
              role={member.role}
              bio={member.bio}
              img={member.img}
            />
          ))}
        </div>
        </FadeUp>
      </div>
    </section>
  );
}