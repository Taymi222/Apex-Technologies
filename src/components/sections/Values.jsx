
//use props in this place and luicide react instead of hardcoding it and use better css

export default function MissionSection() {
  return (
    <section className="py-11 bg-[#f7fafc] ">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-5">
          <h2 className="text-4xl font-extrabold text-slate-800 tracking-tight mb-2 font-playfair">
            Mission &amp; Vision
          </h2>
          <div className="h-1 w-12 bg-[#1e3a5f] mx-auto rounded"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all duration-300 shadow-xl hover:shadow-md flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#3E99DE] text-xl font-bold mb-6">
              ▲
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To deliver innovative and reliable IT solutions that exceed our clients&apos; expectations and unlock new growth.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all duration-300 shadow-xl hover:shadow-md flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#3E99DE] text-xl font-bold mb-6">
              👁
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              To be a globally recognized leader in smart IT solutions,
              driving innovation and reliability in every project.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all duration-300 shadow-xl hover:shadow-md flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-[#3E99DE] text-xl font-bold mb-6">
              ➜
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Our Objective</h3>
            <p className="text-slate-600 leading-relaxed">
              To engineer secure, scalable, and cost-effective technology 
              while prioritizing reliability and measurable outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}