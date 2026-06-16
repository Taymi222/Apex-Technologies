import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
const [openIndex, setOpenIndex] = useState(0);

const faqs = [
{
question:
"How does ApexTech help businesses align technology with their growth objectives?",
answer:
"ApexTech works closely with organizations to assess their current technology environment, identify operational inefficiencies, and develop practical strategies that support business growth. Our consulting approach ensures technology investments align with long-term objectives while improving efficiency, reducing risk, and creating a scalable foundation for future success.",
},
{
question:
"What types of IT solutions can ApexTech implement for my organization?",
answer:
"We provide end-to-end technology solutions tailored to business requirements. Our services include network infrastructure, cloud solutions, cybersecurity enhancements, systems integration, infrastructure modernization, and technology deployments designed to improve reliability, performance, and operational efficiency.",
},
{
question:
"How do managed IT services benefit my business?",
answer:
"Managed IT services allow organizations to focus on their core operations while we handle ongoing monitoring, maintenance, support, and optimization of their technology environment. This helps reduce downtime, improve security, increase system reliability, and provide predictable technology support.",
},
{
question:
"What is ApexTech's approach to IT consulting and advisory services?",
answer:
"Our process begins with understanding your business goals, challenges, and existing technology landscape. We then provide strategic recommendations, implementation guidance, and ongoing support to help your organization make informed technology decisions and maximize the value of its investments.",
},
{
question:
"Can ApexTech support both growing businesses and established enterprises?",
answer:
"Yes. Our solutions are designed to scale alongside our clients. Whether you're a growing business seeking a strong technology foundation or an established organization pursuing digital transformation initiatives, we tailor our services to meet your unique requirements.",
},
{
question:
"Why choose ApexTech as your technology partner?",
answer:
"We combine strategic consulting, technical expertise, and dependable support services under one roof. Our goal is not only to solve immediate technology challenges but also to help organizations build resilient, secure, and future-ready technology environments that support sustainable growth.",
},
];

const toggleFAQ = (index) => {
setOpenIndex(openIndex === index ? null : index);
};

return ( <section
   id="faq"
   className="bg-[#f7fafc] py-24 px-6"
 > <div className="max-w-7xl mx-auto">

    <div className="grid lg:grid-cols-[350px_1fr] gap-16 lg:gap-24">

      {/* Left Side */}
      <div>
        <h2
          className="
            font-playfair
            font-semibold
            text-[#3E99DE]
            leading-tight
            mb-6
            text-[clamp(1.89rem,2.89vw,3.89rem)]
          "
        >
          Frequently Asked Questions
        </h2>

    <h3 className="text-xl font-normal text-slate-800 mb-3">
        Need more info?
        </h3>

        <p className="text-slate-600 leading-relaxed text-lg">
          Explore answers to common questions about our consulting,
          technical solutions, and managed IT services.
        </p>
      </div>

      {/* Right Side */}
      <div className="space-y-2">

        {faqs.map((faq, index) => (
          <div
            key={index}
            className="border-b border-slate-200 pb-2"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="
                w-full
                flex
                items-start
                justify-between
                gap-8
                py-8
                text-left
              "
            >
              <h3
                className="
                  text-slate-900
                  font-semibold
                  font-playfair
                  leading-tight
                  text-[clamp(1.2rem,1.7vw,1.8rem)]
                "
              >
                {faq.question}
              </h3>

              <span className="mt-1 flex-shrink-0 text-slate-500">
                {openIndex === index ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </span>
            </button>

            <div
              className={`
                overflow-hidden
                transition-all
                duration-300
                ${
                  openIndex === index
                    ? "max-h-96 pb-6"
                    : "max-h-0"
                }
              `}
            >
              <p className="text-slate-600 leading-relaxed text-lg max-w-4xl">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}

      </div>
    </div>
  </div>
</section>


);
}
