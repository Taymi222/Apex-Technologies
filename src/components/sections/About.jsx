import { Link } from "react-router-dom";
import aboutImg from "../../assets/aboutt.png";
import SlideLeft from "../animations/SlideLeft";
import SlideRight from "../animations/SlideRight";

export default function AboutSection() {
  return (
    <section id="about" className="py-15 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-9 lg:gap-12 items-center">

          <SlideLeft>
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase text-[#3E99DE] leading-tight mb-8 mt-0 tracking-tight max-w-lg font-playfair">
                Apex Tech IT Solutions &amp; Consulting
              </h2>

            <p className="text-slate-600 leading-relaxed text-[1.05rem] mb-6">
              Apex Tech is a leading provider of innovative and reliable IT solutions for
              businesses across industries. We are committed to delivering high-quality
              services with a focus on security, efficiency, and measurable outcomes. Our
              team of certified engineers and consultants tailors every engagement to the
              unique needs of our clients.
            </p>

            <p className="text-slate-600 leading-relaxed text-[1.05rem] mb-8">
              With years of experience and a deep understanding of modern technology
              stacks, we have built a reputation for excellence and reliability — handling
              complex projects and delivering exceptional results on time and within
              budget.
            </p>

            <div>
              <Link
                to="/about"
                className="text-[#1e3a5f] hover:text-[#3E99DE] font-bold inline-flex items-center gap-2 group transition-colors text-[1.05rem] cursor-pointer"
              >
                Learn more about us
                <span className="group-hover:translate-x-1.5 transition-transform duration-200 text-lg">→</span>
              </Link>
            </div>
          </div>
          </SlideLeft>

          
          {/* Right Column - Image */}
          <div className="relative max-w-[500px] mx-auto">
            <SlideRight>
            <div className="overflow-hidden rounded-2xl shadow-2xl border border-slate-100/80 mt-0">
              <img
                src={aboutImg}
                alt="Apex Tech Team Collaboration"
                className="w-full h-auto object-cover hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
            </SlideRight>
          </div>
        
        </div>
      </div>
    </section>
  );
}
