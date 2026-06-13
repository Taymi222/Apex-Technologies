import { ArrowRight } from "lucide-react";

export default function CaseStudies() {
    return (
        <section
            id="case-studies"
            className="bg-[#1e3a5f] py-24 px-6"
        >
            <div className="max-w-7xl mx-auto">

                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* Left */}
                    <div>
                        <p className="uppercase tracking-[0.2em] text-[#3E99DE] font-semibold text-sm mb-4">
                            Case Studies
                        </p>

                        <h2 className="font-playfair font-bold leading-tight text-slate-900 text-[clamp(2.5rem,5vw,4.5rem)]">
                            Real Results,
                            <br />
                            <span className="text-[#3E99DE]">
                                Real Impact
                            </span>
                        </h2>
                    </div>

                    {/* Right */}
                    <div>
                        <p className="text-slate-600 text-lg leading-relaxed mb-8">
                            Explore recent triumphs where we helped customers
                            streamline operations, optimize infrastructure,
                            strengthen security, and scale with confidence.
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
                            Read More
                            <ArrowRight size={18} />
                        </button>
                    </div>

                </div>

            </div>
        </section>
    );
}