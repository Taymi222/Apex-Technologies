import React from "react";

const servicePillars = [
  {
    number: "01",
    title: "IT Consulting & Advisory",
    description:
      "We help organizations make smarter technology decisions through strategic planning, governance, risk management, and digital transformation initiatives.",
    cards: [
      {
        title: "Strategic Planning",
        items: ["IT Roadmap Development", "Digital Transformation Strategy", "Technology Audits", "IT Budget Planning"],
      },
      {
        title: "Governance & Compliance",
        items: ["IT Risk Assessments", "Policy Development", "Compliance Reviews", "Security Frameworks"],
      },
      {
        title: "Business Technology Advisory",
        items: ["Process Optimization", "Technology Selection", "Vendor Evaluation", "Change Management"],
      },
    ],
  },
  {
    number: "02",
    title: "Technical & IT Solutions",
    description:
      "Our team designs and implements scalable technology solutions that improve operational performance, security, and long-term business growth.",
    cards: [
      {
        title: "Infrastructure Solutions",
        items: ["Network Design", "Server Deployment", "Systems Architecture", "Infrastructure Optimization"],
      },
      {
        title: "Cloud Solutions",
        items: ["Cloud Migration", "Cloud Management", "Backup Solutions", "Disaster Recovery"],
      },
      {
        title: "Cybersecurity Solutions",
        items: ["Security Audits", "Threat Protection", "Access Control Systems", "Vulnerability Assessments"],
      },
    ],
  },
  {
    number: "03",
    title: "IT Services",
    description:
      "Our managed services keep your systems secure, reliable, and available through proactive support, monitoring, and administration.",
    cards: [
      {
        title: "Managed Services",
        items: ["24/7 Monitoring", "Preventive Maintenance", "Infrastructure Management", "Performance Reporting"],
      },
      {
        title: "Technical Support",
        items: ["Help Desk Services", "Troubleshooting", "Remote Assistance", "Incident Resolution"],
      },
      {
        title: "System Administration",
        items: ["Patch Management", "Software Updates", "Asset Management", "User Administration"],
      },
    ],
  },
];

export default function ServicePillars() {
  return (
    <section className="bg-[#f7fafc] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2
          className="text-center font-bold text-[#3E99DE] mb-12"
          style={{
            fontFamily: "'Georgia', 'Times New Roman', serif",
            fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
          }}
        >
          Integrated Capabilities: Our Three Strategic Pillars
        </h2>

        {/* Pillars stacked */}
        <div className="flex flex-col gap-8">
          {servicePillars.map((pillar) => (
            <div
              key={pillar.number}
              className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-gray-100"
            >
              {/* Pillar title */}
              <h3
                className="font-bold text-[#3E99DE] mb-3"
                style={{
                  fontFamily: "'Georgia', 'Times New Roman', serif",
                  fontSize: "clamp(1.2rem, 2.5vw, 1.8rem)",
                }}
              >
                {pillar.number}. {pillar.title}
              </h3>

              {/* Divider */}
              <div className="h-[2px] bg-[#3E99DE]/30 rounded-full mb-5" />

              {/* Description */}
              <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-4xl">
                {pillar.description}
              </p>

              {/* Sub-cards — 1 col → 2 col → 3 col */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {pillar.cards.map((card) => (
                  <div
                    key={card.title}
                    className="bg-[#f8fafc] rounded-xl p-6 border border-slate-100 hover:shadow-md transition-shadow duration-300"
                  >
                    <h4 className="font-bold text-slate-800 text-[15px] mb-4">
                      {card.title}
                    </h4>
                    <ul className="space-y-2">
                      {card.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-slate-500 text-sm leading-relaxed">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#3E99DE] flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}