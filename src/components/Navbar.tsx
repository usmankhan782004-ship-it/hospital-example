"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Stethoscope, Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Our Doctors", href: "#doctors" },
  { label: "Services", href: "#features" },
  { label: "Book Appointment", href: "#appointment" },
  { label: "Lab Prices", href: "#appointment" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto" style={{ paddingLeft: "20px", paddingRight: "20px" }}>
          <div className="flex items-center justify-between h-16 gap-4 overflow-hidden">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 group shrink-0">
              <div className="w-8 h-8 rounded-xl bg-[#0d9488] flex items-center justify-center shadow-md group-hover:bg-[#0f766e] transition-colors shrink-0">
                <Stethoscope className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <p className="text-sm text-[#0f172a] leading-tight font-bold">
                  Al-Khaleej
                </p>
                <p className="text-[10px] text-[#0d9488] font-semibold leading-tight tracking-wide">
                  MEDICAL COMPLEX
                </p>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-5 flex-1 justify-center">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[13px] font-medium text-slate-600 hover:text-[#0d9488] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA + Mobile */}
            <div className="flex items-center gap-2 shrink-0 mr-3">
              <a
                href="tel:+922112345678"
                className="hidden xl:flex items-center gap-1.5 text-[13px] font-semibold text-[#0d9488] hover:text-[#0f766e] whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                021-1234-5678
              </a>
              <a
              href="#appointment"
              style={{ padding: "12px 28px" }}
              className="hidden lg:flex items-center justify-center rounded-full bg-[#0d9488] text-white font-bold text-[13px] hover:bg-[#0f766e] transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              Book Now
            </a>
              <button
                className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 bg-white shadow-lg border-b border-gray-100 md:hidden"
          >
            <nav className="flex flex-col px-4 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-slate-700 hover:text-[#0d9488] py-2 border-b border-slate-100"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#appointment"
                onClick={() => setMobileOpen(false)}
                style={{ padding: "14px 24px" }}
                className="flex justify-center items-center w-full rounded-full bg-[#0d9488] text-white font-bold text-sm shadow-md"
              >
                Book Now
              </a>
              <a
                href="tel:+922112345678"
                className="flex items-center gap-2 text-[#0d9488] font-semibold"
              >
                <Phone className="w-4 h-4" />
                021-1234-5678
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
