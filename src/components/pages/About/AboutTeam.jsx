const team = [
  {
    name: "Apex Staff",
    role: "IT Infrastructure Engineer",
    bio: "Highly trained and certified in network architecture, server management, and cloud deployments.",
    img: null,
  },
  {
    name: "Apex Staff",
    role: "Cybersecurity Analyst",
    bio: "Specializing in threat detection, penetration testing, and enterprise security compliance.",
    img: null,
  },
  {
    name: "Apex Staff",
    role: "IT Consultant",
    bio: "Ensuring all projects align with client goals, industry best practices, and technology standards.",
    img: null,
  },
];

function TeamCard({ name, role, bio, img }) {
  return (
    <div className="bg-[#f0f2f5] rounded-2xl px-8 py-10 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300">
      
      {/* Photo */}
      <div className="w-24 h-24 rounded-full overflow-hidden bg-[#ddeeff] mb-6 ring-4 ring-white shadow-md flex items-center justify-center">
        {img ? (
          <img src={img} alt={name} className="w-full h-full object-cover" />
        ) : (
          <svg viewBox="0 0 48 48" fill="none" className="w-10 h-10">
            <circle cx="24" cy="18" r="8" fill="#3E99DE" opacity="0.4" />
            <path d="M8 40c0-10 32-10 32 0" fill="#3E99DE" opacity="0.4" />
          </svg>
        )}
      </div>

      <h3 className="font-bold text-slate-900 text-lg mb-1">{name}</h3>
      <p className="text-[#3E99DE] font-semibold text-sm mb-4">{role}</p>
      <p className="text-slate-500 text-sm leading-relaxed">{bio}</p>
    </div>
  );
}

export default function AboutTeam() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-center font-extrabold text-[#1a2e9e] mb-14"
          style={{
            fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
            fontFamily: "'Georgia', 'Times New Roman', serif",
          }}
        >
          Meet Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, i) => (
            <TeamCard key={i} {...member} />
          ))}
        </div>
      </div>
    </section>
  );
}