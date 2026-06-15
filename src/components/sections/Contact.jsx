import { Link } from "react-router-dom";

export default function Contact() {
return ( <section
   id="contact"
   className="relative bg-[#1e3a5f] py-20 px-6 text-center overflow-hidden"
 >
<div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />
  <div className="relative max-w-5xl mx-auto z-10">
    {/* Heading */}
    <h2
      className="
        font-playfair
        font-bold
        text-white
        leading-tight
        mb-8
        text-[clamp(1.8rem,4vw,3.2rem)]
      "
    >
      Ready to Transform Your Business?
    </h2>

    {/* CTA Button */}
    <button
      
      className="
        inline-block
        bg-[#f7fafc]
        text-[#3E99DE]
        font-bold
        px-10
        py-4
        rounded-full
        shadow-md
        hover:shadow-xl
        transition-all
        duration-300
        hover:scale-[1.05]
        hover:bg-slate-50
        cursor-pointer
        text-base
      "
    >
       <Link to="/contact">
       Request a Consultation
       </Link>
      
    </button>
  </div>
</section>


);
}
