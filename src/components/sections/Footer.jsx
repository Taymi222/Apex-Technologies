import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

export default function Footer() {
  return (
    <div className="bg-[#1e3a5f] rounded-t-[40px] px-4 sm:px-6 lg:px-10 pt-12 pb-8">
      <div className="max-w-6xl mx-auto">

        {/* ── CTA ── */}
        <div className="mb-10">
          <h2
            className="font-bold text-white mb-5"
            style={{
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontFamily: "playfair",
            }}
          >
           Ready to Transform Your Technology?
          </h2>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#1E60E2] font-bold px-8 py-4 rounded-full hover:bg-blue-50 transition-colors duration-200 shadow-md"
            style={{ fontSize: "clamp(0.875rem, 1.4vw, 1rem)" }}
          >
            Schedule a Call <span>↗</span>
          </Link>
        </div>

        {/* ── Footer Card ── */}
        <div className="bg-white rounded-3xl px-8 sm:px-12 pt-12 pb-8 shadow-xl">

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-1">
              <img src={logo} alt="ApexTech" className="h-11 mb-5" />
              <p className="text-slate-500 text-sm leading-relaxed">
                Empowering businesses through smart IT solutions, expert
                consulting, and managed services that drive growth and
                operational excellence.
              </p>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-widest mb-5">
                Services
              </h3>
              <ul className="space-y-3">
                {["IT Consulting & Advisory", "Technical & IT Solutions", "IT Services", "Case Studies"].map((item) => (
                  <li key={item}>
                    <Link to="/services" className="text-slate-500 text-sm hover:text-[#3E99DE] transition-colors">
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-widest mb-5">
                Company
              </h3>
              <ul className="space-y-3">
                {[
                  { label: "About Us", to: "/about" },
                  { label: "Projects", to: "/projects" },
                  { label: "Contact", to: "/contact" },
                  { label: "FAQ", to: "/faq" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="text-slate-500 text-sm hover:text-[#3E99DE] transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-bold text-slate-900 text-xs uppercase tracking-widest mb-5">
                Contact
              </h3>
              <ul className="space-y-3 text-slate-500 text-sm">
                <li>info@apextech.com</li>
                <li>+234 800 000 0000</li>
                <li>Lagos, Nigeria</li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-slate-400 text-sm">
              © 2026 <span className="text-[#3E99DE] font-semibold">ApexTech</span>. All rights reserved.
            </p>
            <p className="text-slate-400 text-sm">Integrity · Innovation · Excellence</p>
          </div>

        </div>
      </div>
    </div>
  );
}