export default function ContactCTA() {
return ( <section
   id="contact"
   className="
     bg-[#1e3a5f]
     text-center
     px-6
     pt-20
     pb-12
     rounded-t-[32px]
   "
 > <div className="max-w-4xl mx-auto">


    <h2
      className="
        font-playfair
        font-bold
        text-white
        leading-tight
        mb-8
        text-[clamp(2rem,4vw,3.5rem)]
      "
    >
      Ready to Transform Your Technology?
    </h2>

    <a
      href="#contact-us"
      className="
        inline-block
        bg-white
        text-[#1e3a5f]
        font-semibold
        px-8
        py-4
        rounded-full
        transition-all
        duration-300
        hover:scale-105
      "
    >
      Request a Consultation
    </a>

  </div>
</section>

);
}
