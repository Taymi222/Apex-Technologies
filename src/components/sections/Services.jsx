import React from 'react';
import { Link } from 'react-router-dom';

import { BriefcaseBusiness, Settings, Headset, ArrowRight, Grid2x2, } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "IT Consulting & Advisory",
      description:
        "Strategic technology guidance to help businesses align IT with organizational goals and drive sustainable growth.",
      icon: BriefcaseBusiness,
    },
    {
      title: "Technical & IT Solutions",
      description:
        "End-to-end technology solutions including infrastructure, networking, cloud services, and system integration.",
      icon: Settings,
    },
    {
      title: "IT Services",
      description:
        "Reliable managed services, technical support, monitoring, maintenance, and ongoing operational assistance.",
      icon: Headset,
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#f7fafc] py-11 px-6"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-center font-playfair font-bold text-[#3E99DE] text-4xl mb-10">
          Our Core Services
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className="
              bg-white
              rounded-xl
              p-3
              text-center
              shadow-lg
              border-2
              border-transparent
              transition-all
              duration-300
              hover:border-[#3E99DE]
              hover:-translate-y-2
              hover:shadow-xl
              cursor-pointer
            "
              >

                {/* Icon Circle */}
                <div
                  className="
                w-18
                h-18
                rounded-full
                bg-[#3E99DE]/10
                flex
                items-center
                justify-center
                mx-auto
                mb-5
              "
                >
                  <Icon
                    size={45}
                    className="text-[#3E99DE]"
                  />
                </div>

                {/* Title */}
                <h3 className="font-playfair text-2xl font-bold text-slate-800 mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-500 leading-relaxed text-lg mb-3">
                  {service.description}
                </p>

                {/* CTA */}
                <button
                  className="
                inline-flex
                items-center
                gap-2
                text-[#3E99DE]
                font-semibold
                transition-all
                hover:gap-3
              "
                >
                  Learn More
                  <ArrowRight size={18} />
                </button>
              </div>
            );
          })}
        </div>
        {/* View All Services Button */}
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
            <Link to="/services">
              <Grid2x2 size={20} />
              View All Services
            </Link>
          </button>
        </div>
      </div>
    </section>
  );
}


