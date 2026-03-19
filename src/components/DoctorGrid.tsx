"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Clock, Stethoscope, ChevronLeft, ChevronRight, MessageCircle, AlertCircle } from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Dr. Ahmed Siddiqui",
    specialty: "Cardiologist",
    qualification: "MBBS, FCPS (Cardiology)",
    timing: "Mon – Fri · 6PM – 9PM",
    timingShort: "6PM – 9PM",
    experience: "12 Years",
    avatar: "AS",
    color: "bg-blue-50 text-blue-700 border-blue-100",
    whatsapp: "923001234567",
    urgent: true,
  },
  {
    id: 2,
    name: "Dr. Nadia Farooq",
    specialty: "Pediatrician",
    qualification: "MBBS, DCH, FCPS",
    timing: "Mon – Sat · 5PM – 8PM",
    timingShort: "5PM – 8PM",
    experience: "9 Years",
    avatar: "NF",
    color: "bg-rose-50 text-rose-700 border-rose-100",
    whatsapp: "923001234568",
    urgent: false,
  },
  {
    id: 3,
    name: "Dr. Omar Qadir",
    specialty: "General Physician",
    qualification: "MBBS, MCPS",
    timing: "Daily · 8AM – 2PM",
    timingShort: "8AM – 2PM",
    experience: "7 Years",
    avatar: "OQ",
    color: "bg-emerald-50 text-emerald-700 border-emerald-100",
    whatsapp: "923001234569",
    urgent: false,
  },
  {
    id: 4,
    name: "Dr. Sara Malik",
    specialty: "Gynecologist",
    qualification: "MBBS, FCPS (Obs & Gyne)",
    timing: "Tue – Sun · 7PM – 10PM",
    timingShort: "7PM – 10PM",
    experience: "11 Years",
    avatar: "SM",
    color: "bg-purple-50 text-purple-700 border-purple-100",
    whatsapp: "923001234570",
    urgent: false,
  },
  {
    id: 5,
    name: "Dr. Imran Baig",
    specialty: "Orthopedic Surgeon",
    qualification: "MBBS, FCPS (Ortho)",
    timing: "Mon, Wed, Fri · 6PM – 9PM",
    timingShort: "6PM – 9PM",
    experience: "15 Years",
    avatar: "IB",
    color: "bg-amber-50 text-amber-700 border-amber-100",
    whatsapp: "923001234571",
    urgent: true,
  },
  {
    id: 6,
    name: "Dr. Fatima Zahra",
    specialty: "Dermatologist",
    qualification: "MBBS, DDV",
    timing: "Sat – Sun · 5PM – 8PM",
    timingShort: "5PM – 8PM",
    experience: "6 Years",
    avatar: "FZ",
    color: "bg-teal-50 text-teal-700 border-teal-100",
    whatsapp: "923001234572",
    urgent: false,
  },
];

function DoctorCard({ doctor }: { doctor: (typeof doctors)[0] }) {
  const waMessage = encodeURIComponent(
    `Hi! I'd like to book an appointment with ${doctor.name} (${doctor.specialty}). Preferred time: ${doctor.timingShort}`
  );
  const waLink = `https://wa.me/${doctor.whatsapp}?text=${waMessage}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      className="doctor-card bg-white rounded-3xl border border-slate-100 overflow-hidden flex flex-col relative"
    >
      {/* Red accent for urgent/on-call doctors */}
      {doctor.urgent && (
        <div
          style={{ padding: "4px 14px" }}
          className="absolute top-3 right-3 flex items-center justify-center gap-1.5 bg-red-50/95 backdrop-blur rounded-full border border-red-100 shadow-sm"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] uppercase font-bold text-red-600 tracking-wider">On Call</span>
        </div>
      )}

      {/* Content */}
      <div className="p-5 flex flex-col items-center text-center flex-1">
        {/* Avatar */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-[15px] font-bold border shadow-sm mb-3 ${doctor.color}`}
        >
          {doctor.avatar}
        </div>
        <h3 className="text-[15px] font-bold text-[#0f172a] leading-tight mb-1">{doctor.name}</h3>
        <p className="text-[12px] text-[#0d9488] font-bold mb-1.5">{doctor.specialty}</p>
        <p className="text-[11px] text-slate-500 font-medium px-2 leading-relaxed">{doctor.qualification}</p>

        <div className="w-full h-px bg-slate-100 my-4" />

        {/* Details */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center justify-center gap-1.5 text-slate-600">
            <Clock className="w-3.5 h-3.5 flex-shrink-0 text-[#0d9488]" />
            <p className="text-[12px] font-semibold">
              {doctor.timingShort}
            </p>
          </div>
          <div className="flex items-center justify-center gap-1.5 text-slate-600">
            <Stethoscope className="w-3.5 h-3.5 flex-shrink-0 text-[#0d9488]" />
            <p className="text-[12px]">
              <span className="font-bold text-slate-700">{doctor.experience}</span> Exp.
            </p>
          </div>
        </div>
      </div>

      {/* Book button */}
      <div className="p-4 pt-0 mt-auto flex justify-center">
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          style={{ padding: "12px 28px" }}
          className="inline-flex items-center justify-center gap-2 text-[#10b981] font-bold text-[13px] bg-green-50/50 rounded-full hover:bg-[#10b981] hover:text-white transition-colors border border-green-100/50"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Book</span>
        </a>
      </div>
    </motion.div>
  );
}

export function DoctorGrid() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showAll, setShowAll] = useState(false);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -280 : 280, behavior: "smooth" });
    }
  };

  return (
    <section id="doctors" className="py-20 bg-slate-50 border-y border-slate-100 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto" style={{ paddingLeft: "20px", paddingRight: "20px" }}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span
            style={{ padding: "6px 24px", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "fit-content", margin: "0 auto 16px" }}
            className="gap-2 rounded-full bg-red-50 text-red-600 border border-red-100 text-[11px] font-bold uppercase tracking-wider shadow-sm"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            24/7 Available
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mb-4">
            PMDC Verified Specialists
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
            Book your appointment directly via WhatsApp. Wait times under 15 minutes.
            Always here when you need us.
          </p>
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {(showAll ? doctors : doctors.slice(0, 6)).map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>

        {/* Mobile horizontal carousel */}
        <div className="md:hidden relative" style={{ marginLeft: "-20px", marginRight: "-20px", paddingLeft: "20px", paddingRight: "20px" }}>
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-6 pt-2 px-1 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: "none" }}
          >
            {doctors.map((doc) => (
              <div key={doc.id} className="min-w-[260px] max-w-[280px] snap-start">
                <DoctorCard doctor={doc} />
              </div>
            ))}
          </div>

          {/* Scroll buttons */}
          <button
            onClick={() => scroll("left")}
            className="absolute left-6 top-[40%] -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow-md border border-slate-200 flex items-center justify-center hover:bg-white z-10 text-slate-600"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="absolute right-6 top-[40%] -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow-md border border-slate-200 flex items-center justify-center hover:bg-white z-10 text-slate-600"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Show more (desktop) */}
        {!showAll && doctors.length > 6 && (
          <div className="hidden md:flex justify-center mt-10">
            <button
              onClick={() => setShowAll(true)}
              style={{ padding: "14px 32px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
              className="rounded-full border border-[#0d9488] text-[#0d9488] font-bold text-[14px] hover:bg-[#0d9488] hover:text-white transition-colors shadow-sm"
            >
              View All Consultants
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
