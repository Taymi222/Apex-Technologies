import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const ADDRESS =
  "1A, Lagoon Avenue, Osborne Foreshore Estate, Ikoyi, Lagos, Nigeria";

export default function ContactInfo() {
  return (
    <div>
      <h2
        className="
          font-playfair
          font-semibold
          text-[clamp(1.8rem,3vw,2.3rem)]
          text-slate-900
          mb-3
        "
      >
        Contact Information
      </h2>

      <p className="mb-8 text-slate-600 leading-relaxed">
        Have a project in mind or need technical guidance?
        Reach out and we'll be happy to help.
      </p>

      <div className="space-y-8">
        {/* Location */}
        <div className="flex items-start gap-4">
          <MapPin
            size={20}
            className="mt-1 flex-shrink-0 text-[#2B6CB0]"
          />

          <div>
            <h3 className="font-medium text-slate-900 mb-1">
              Location
            </h3>

            <p className="text-slate-600 leading-relaxed">
              1A, Lagoon Avenue,
              <br />
              Osborne Foreshore Estate,
              <br />
              Ikoyi, Lagos, Nigeria
            </p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-start gap-4">
          <Phone
            size={20}
            className="mt-1 flex-shrink-0 text-[#2B6CB0]"
          />

          <div>
            <h3 className="font-medium text-slate-900 mb-1">
              Phone
            </h3>

            <p className="text-slate-600">
              +234 705 981 3708
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-start gap-4">
          <Mail
            size={20}
            className="mt-1 flex-shrink-0 text-[#2B6CB0]"
          />

          <div>
            <h3 className="font-medium text-slate-900 mb-1">
              Email
            </h3>

            <p className="text-slate-600 break-all">
              apextechnologies444@gmail.com
            </p>
          </div>
        </div>
      </div>

      {/* Google Map */}
      <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
        <iframe
          title="ApexTech Location"
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            ADDRESS
          )}&output=embed`}
          width="100%"
          height="320"
          loading="lazy"
          style={{ border: 0 }}
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}