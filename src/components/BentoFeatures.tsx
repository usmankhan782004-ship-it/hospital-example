"use client";

import { motion } from "framer-motion";
import {
  FlaskConical,
  Truck,
  Video,
  ClipboardList,
  Activity,
  Clock,
  ShieldCheck,
  Zap,
} from "lucide-react";

const bentoItems = [
  {
    id: "pharmacy",
    icon: Truck,
    title: "Verified Pharmacy",
    description: "Doorstep delivery for medications across North Karachi. Refill online.",
    badge: "Free Delivery",
    badgeColor: "bg-emerald-50 text-emerald-600",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    id: "tele",
    icon: Video,
    title: "Tele-Consultation",
    description: "WhatsApp video consults from home. No app required.",
    badge: "Available Now",
    badgeColor: "bg-purple-50 text-purple-600",
    iconBg: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    id: "records",
    icon: ClipboardList,
    title: "Digital Records",
    description: "Secure, shareable file for all Rx & test history.",
    badge: "Secure",
    badgeColor: "bg-amber-50 text-amber-600",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    id: "emergency",
    icon: Activity,
    title: "24/7 Emergency",
    description: "Round-the-clock ER care with on-call physicians.",
    badge: "Always Open",
    badgeColor: "bg-red-50 text-red-600",
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
  },
  {
    id: "timing",
    icon: Clock,
    title: "Flexible Timing",
    description: "OPD: Morning 8AM–2PM | Evening 5PM–10PM.",
    badge: "All Week",
    badgeColor: "bg-teal-50 text-teal-600",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
  },
];

const whyItems = [
  { icon: ShieldCheck, text: "PMDC Verified" },
  { icon: Zap, text: "WhatsApp Reports" },
  { icon: Truck, text: "Meds Delivery" },
  { icon: Activity, text: "24/7 ER" },
];

export function BentoFeatures() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto" style={{ paddingLeft: "20px", paddingRight: "20px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span
            style={{ padding: "6px 24px", display: "inline-flex", alignItems: "center", justifyContent: "center", width: "fit-content", margin: "0 auto 16px" }}
            className="gap-2 rounded-full bg-[#0d9488]/10 text-[#0d9488] border border-[#0d9488]/20 text-[11px] font-bold uppercase tracking-wider shadow-sm"
          >
            <Zap className="w-3.5 h-3.5" />
            Digital Clinic
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mb-4">
            Healthcare, <span className="text-[#0d9488]">Reimagined</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto text-sm leading-relaxed">
            We combine the warmth of a neighborhood clinic with the speed
            and convenience of digital healthcare.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {/* ── Hero gradient card ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bento-card md:row-span-2 bg-gradient-to-b from-[#0d9488] to-[#0569a0] rounded-3xl p-7 text-white flex flex-col overflow-hidden relative min-h-[320px]"
          >
            {/* decorative circle */}
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5" />

            <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center mb-4 flex-shrink-0">
              <FlaskConical className="w-5 h-5 text-white" />
            </div>
            <span
              style={{ padding: "6px 20px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
              className="self-start rounded-full bg-white/20 text-[11px] font-bold uppercase tracking-wider mb-3 shadow-sm border border-white/10"
            >
              Digital First
            </span>
            <h3 className="text-xl font-extrabold mb-2 leading-snug">Instant Lab Reports</h3>
            <p className="text-white/80 text-sm leading-relaxed flex-1 mt-2">
              Get reports on WhatsApp within hours. No queues, no lost slips.
            </p>

            <div className="mt-auto pt-4 flex flex-col gap-2">
              <p className="text-xs font-medium text-white/70">
                CBC · Lipid Profile · HbA1c +80 more
              </p>
              <div
                style={{ padding: "6px 16px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                className="gap-2 rounded-full bg-red-500/20 border border-red-400/30 w-fit"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                <span className="text-[10px] font-bold text-red-200 uppercase tracking-widest">Same-day results</span>
              </div>
            </div>
          </motion.div>

          {/* ── Regular bento cards ── */}
          {bentoItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i + 1) * 0.07 }}
                className={`bento-card rounded-3xl p-5 border border-slate-100 flex flex-col overflow-hidden ${
                  item.id === "emergency" ? "bg-red-50 border-red-100" : "bg-[#f8fafc]"
                }`}
              >
                <div className={`w-10 h-10 rounded-2xl ${item.iconBg} flex items-center justify-center mb-3 flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
                <span style={{ padding: "6px 20px" }} className={`inline-flex self-start items-center justify-center rounded-full text-xs font-bold mb-3 ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <h3 className="text-sm font-bold text-[#0f172a] mb-1">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Why Choose Us strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {whyItems.map(({ icon: Icon, text }, i) => (
            <div
              key={text}
              style={{ padding: "10px 20px", width: "fit-content", margin: "0 auto" }}
              className={`flex items-center justify-center gap-2.5 rounded-full border shadow-sm ${
                i === 3 ? "bg-red-50 border-red-100" : "bg-[#f8fafc] border-slate-100"
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                i === 3 ? "bg-red-100" : "bg-[#0d9488]/10"
              }`}>
                <Icon className={`w-3.5 h-3.5 ${i === 3 ? "text-red-600" : "text-[#0d9488]"}`} />
              </div>
              <p className="text-[11px] font-bold text-slate-600 tracking-wide">{text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
