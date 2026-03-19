"use client";

import { Stethoscope, Phone, MapPin, Clock, MessageCircle, Mail } from "lucide-react";

const links = {
  clinic: [
    { label: "Our Doctors", href: "#doctors" },
    { label: "Lab Services", href: "#features" },
    { label: "Book Appointment", href: "#appointment" },
    { label: "Lab Test Prices", href: "#lab-prices" },
    { label: "Pharmacy", href: "#features" },
  ],
  services: [
    { label: "Tele-Consultation", href: "#features" },
    { label: "Digital Lab Reports", href: "#features" },
    { label: "Home Delivery Rx", href: "#features" },
    { label: "Emergency Care", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#0d9488] flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-bold leading-tight">Al-Khaleej</p>
                <p className="text-[10px] text-[#0d9488] font-semibold tracking-wide">
                  MEDICAL COMPLEX
                </p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5">
              Advanced healthcare for North Karachi families. PMDC Verified. Digital
              Lab Reports. 24/7 Emergency.
            </p>
            <div className="flex gap-3">
              <a
                href="https://wa.me/923001234567"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#25D366] flex items-center justify-center hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="tel:+922112345678"
                className="w-9 h-9 rounded-xl bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:info@alkhaleejmedical.pk"
                className="w-9 h-9 rounded-xl bg-slate-700 flex items-center justify-center hover:bg-slate-600 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Clinic Links */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-white">Clinic</h4>
            <ul className="space-y-2.5">
              {links.clinic.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-slate-400 hover:text-[#0d9488] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-white">Digital Services</h4>
            <ul className="space-y-2.5">
              {links.services.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-slate-400 hover:text-[#0d9488] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-white">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0d9488] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-slate-400">
                  Block C, Sector 11-C, North Karachi, Karachi, Pakistan
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0d9488] flex-shrink-0" />
                <a href="tel:+922112345678" className="text-sm text-slate-400 hover:text-[#0d9488]">
                  021-1234-5678
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#0d9488] mt-0.5 flex-shrink-0" />
                <div className="text-sm text-slate-400">
                  <p>Morning OPD: 8AM – 2PM</p>
                  <p>Evening OPD: 5PM – 10PM</p>
                  <p className="text-[#0d9488] font-semibold mt-1">Emergency: 24/7</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Al-Khaleej Medical Complex. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500">PMDC Reg. No. 123456</span>
            <span className="text-slate-700">·</span>
            <span className="text-xs text-slate-500">ISO 9001:2015 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
