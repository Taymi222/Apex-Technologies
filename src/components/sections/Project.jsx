import { ArrowRight, Grid2x2 } from "lucide-react";

export default function CaseStudies() {
  const projects = [
    {
      title: "Cloud Migration Strategy",
      description:
        "Helped a logistics company migrate to AWS and reduce downtime.",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
    },
    {
      title: "Cybersecurity Assessment",
      description:
        "Strengthened security posture and mitigated critical risks.",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3",
    },
    {
      title: "Managed IT Services",
      description:
        "Improved uptime and streamlined support operations.",
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
    },
    {
      title: "Infrastructure Modernization",
      description:
        "Modernized legacy systems and improved scalability.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab",
    },
  ];

  return (
    <div id="projects" className="scroll-mt-20">
      {/* Cards Section with Light Background */}
      <section className="bg-[#f7fafc] py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Project Cards */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="
                  bg-white
                  rounded-2xl
                  overflow-hidden
                  shadow-sm
                  hover:shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-2
                "
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover"
                />

                <div className="p-6">
                  <h3 className="font-bold text-xl text-slate-900 mb-3">
                    {project.title}
                  </h3>

                  <p className="text-slate-500 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <button
                    className="
                      inline-flex
                      items-center
                      gap-2
                      text-[#3E99DE]
                      font-semibold
                      hover:gap-3
                      transition-all
                    "
                  >
                    Read Case Study
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Button */}
          <div className="flex justify-center mt-12">
            <button
              className="
                inline-flex
                items-center
                gap-3
                bg-[#3E99DE]
                hover:bg-[#1e3a5f]
                text-white
                font-semibold
                px-8
                py-4
                rounded-full
                shadow-lg
                transition-all
                duration-300
              "
            >
              <Grid2x2 size={18} />
              View All Case Studies
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}