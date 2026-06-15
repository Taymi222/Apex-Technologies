import {Target, Eye, ArrowUpRight} from "lucide-react";
import FadeUp from "../animations/FadeUp";
// import {motion} from "framer-motion";

export default function MissionSection() {
  const items = [
    {
      title: "Our Mission",
      description:
        "To deliver innovative and reliable IT solutions that exceed our clients' expectations and unlock new growth.",
      icon: Target,
    },
    {
      title: "Our Vision",
      description:
        "To be a globally recognized leader in smart IT solutions, driving innovation and reliability in every project.",
      icon: Eye,
    },
    {
      title: "Our Objective",
      description:
        "To engineer secure, scalable, and cost-effective technology while prioritizing reliability and measurable outcomes.",
      icon: ArrowUpRight,
    },
  ];

  return (
    <section className="bg-[#f7fafc] py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="font-playfair text-4xl font-bold text-[#3E99DE] mb-3">
            Mission & Vision
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <FadeUp 
              key={index}
              delay = {index * 0.15}
              >
                <div
                  className="
                    bg-white
                    rounded-2xl
                    p-8
                    text-center
                    border
                    border-slate-100
                    shadow-sm
                    hover:shadow-lg
                    hover:border-[#3E99DE]/30
                    transition-all
                    duration-300
                  "
                >
                  <div
                    className="
                      w-14
                      h-14
                      mx-auto
                      mb-6
                      rounded-full
                      bg-[#3E99DE]/10
                      flex
                      items-center
                      justify-center
                    "
                  >
                    <Icon
                      size={26}
                      className="text-[#3E99DE]"
                    />
                  </div>

                  <h3 className="font-playfair text-xl font-bold text-slate-900 mb-4">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </FadeUp>
            );
          })}

        </div>
      </div>
    </section>
  );
}