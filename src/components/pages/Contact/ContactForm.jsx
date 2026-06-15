import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

const SERVICES = [
  "IT Consulting & Advisory",
  "Technical & IT Solutions",
  "IT Services",
];

const SERVICE_ID = "service_kthfjsb";
const TEMPLATE_ID = "template_g1wvo4h";
const PUBLIC_KEY = "WgO5XN8KxQQNanz2F";

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus("sending");

    emailjs
      .sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        PUBLIC_KEY
      )
      .then(() => {
        setStatus("success");
        formRef.current.reset();
      })
      .catch((err) => {
        console.error("EmailJS error:", err);
        setStatus("error");
      });
  };

  const inputStyles = () =>
    `
      w-full
      rounded-xl
      border
      border-slate-200
      px-4
      py-3
      text-sm
      text-slate-800
      placeholder:text-slate-400
      focus:outline-none
      focus:ring-2
      focus:ring-[#3E99DE]/20
      focus:border-[#3E99DE]
      transition
    `;

  return (
    <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-slate-200">
      <h2
        className="
          font-playfair
          font-semibold
          text-[clamp(1.8rem,3vw,2.3rem)]
          text-[#3E99DE]
          mb-3
          
        "
      >
        Get In Touch
      </h2>

      <p className="mb-8 text-slate-600">
        Tell us about your project and we'll get back to
        you as soon as possible.
      </p>

      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Full Name
          </label>

          <input
            type="text"
            name="from_name"
            required
            placeholder="Type your full name"
            className={inputStyles()}
          />
        </div>

        {/* Email + Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="from_email"
              required
              placeholder="example@company.com"
              className={inputStyles()}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-600 mb-2">
              Company Name
            </label>

            <input
              type="text"
              name="company"
              placeholder="Company name"
              className={inputStyles()}
            />
          </div>
        </div>

        {/* Service */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Select a Service
          </label>

          <select
            name="service"
            required
            defaultValue=""
            className={inputStyles()}
          >
            <option value="" disabled>
              Please select a service
            </option>

            {SERVICES.map((service) => (
              <option
                key={service}
                value={service}
              >
                {service}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-2">
            Business Details
          </label>

          <textarea
            name="message"
            required
            rows={6}
            placeholder="Describe your needs"
            className={`${inputStyles()} resize-none`}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "sending"}
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            rounded-full
            bg-[#3E99DE]
            hover:bg-[#1e3a5f]
            disabled:opacity-60
            disabled:cursor-not-allowed
            text-white
            font-medium
            px-8
            py-3.5
            transition-colors
            duration-200
          "
        >
          {status === "sending" && (
            <Loader2
              size={18}
              className="animate-spin"
            />
          )}

          {status === "sending"
            ? "Sending..."
            : "Send Message"}
        </button>

        {/* Success */}
        {status === "success" && (
          <div className="flex items-center gap-2 text-green-600 text-sm">
            <CheckCircle2 size={18} />
            <span>
              Message sent successfully! We'll be in touch
              within 48 hours.
            </span>
          </div>
        )}

        {/* Error */}
        {status === "error" && (
          <div className="flex items-center gap-2 text-red-500 text-sm">
            <AlertCircle size={18} />
            <span>
              Something went wrong. Please try again or
              email us directly.
            </span>
          </div>
        )}
      </form>
    </div>
  );
}