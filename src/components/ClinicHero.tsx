"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  Activity,
  ClipboardList,
  Clock,
  ShieldCheck,
  Star,
} from "lucide-react";

const stats = [
  { value: "5,000+", label: "Patients" },
  { value: "15+", label: "Specialists" },
  { value: "24/7", label: "Emergency" },
  { value: "98%", label: "Satisfaction" },
];

export function ClinicHero() {
  return (
    <section
      style={{ paddingTop: "80px", minHeight: "100vh" }}
      className="w-full hero-gradient overflow-hidden"
    >
      <div
        style={{ paddingTop: "40px", paddingBottom: "60px", paddingLeft: "20px", paddingRight: "20px" }}
        className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-14 items-start lg:items-center"
      >

        {/* ── LEFT: Text col ── */}
        <div style={{ minWidth: 0, flex: "1 1 50%" }}>

          {/* Trust badge row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "20px" }}
          >
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "4px 12px", borderRadius: "999px",
              background: "#fff", border: "1px solid rgba(13,148,136,0.25)",
              color: "#0d9488", fontSize: "12px", fontWeight: 600,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)", whiteSpace: "nowrap"
            }}>
              <ShieldCheck style={{ width: 12, height: 12, flexShrink: 0 }} />
              PMDC Verified
            </span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "4px 12px", borderRadius: "999px",
              background: "#fef2f2", border: "1px solid #fecaca",
              color: "#dc2626", fontSize: "12px", fontWeight: 600,
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)", whiteSpace: "nowrap"
            }}>
              <Activity style={{ width: 12, height: 12, flexShrink: 0 }} />
              24/7 Emergency
            </span>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: "4px",
              padding: "3px 10px", borderRadius: "999px",
              background: "#fff", border: "1px solid #e2e8f0",
              color: "#475569", fontSize: "11px", fontWeight: 600,
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)", whiteSpace: "nowrap"
            }}>
              <Star style={{ width: 10, height: 10, flexShrink: 0 }} />
              ISO Labs
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            style={{
              fontSize: "clamp(28px, 4vw, 44px)",
              fontWeight: 800,
              color: "#0f172a",
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              marginBottom: "16px",
            }}
          >
            Advanced Care,{" "}
            <span style={{ color: "#0d9488" }}>Minutes Away</span>
            {" "}in{" "}
            <span style={{ color: "#ef4444" }}>North Karachi.</span>
          </motion.h1>

          {/* Sub-headline pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "28px" }}
          >
            {[
              { label: "✓ PMDC Verified", bg: "rgba(13,148,136,0.1)", color: "#0d9488" },
              { label: "🚨 24/7 ER", bg: "#fef2f2", color: "#dc2626" },
              { label: "📋 Digital Labs", bg: "#f1f5f9", color: "#475569" },
            ].map((p) => (
              <span key={p.label} style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                padding: "6px 20px", borderRadius: "999px",
                background: p.bg, color: p.color,
                fontSize: "12px", fontWeight: 700,
                whiteSpace: "nowrap"
              }}>
                {p.label}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginBottom: "36px" }}
          >
            <a
              href="#appointment"
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                padding: "16px 36px", borderRadius: "999px",
                background: "#0d9488", color: "#fff",
                fontWeight: 700, fontSize: "14px",
                textDecoration: "none", whiteSpace: "nowrap",
                boxShadow: "0 2px 8px rgba(13,148,136,0.15)",
                transition: "background 0.2s",
              }}
            >
              Book Now
            </a>
            <a
              href="#lab-prices"
              style={{
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                padding: "16px 36px", borderRadius: "999px",
                background: "#fff", color: "#0d9488",
                fontWeight: 700, fontSize: "14px",
                textDecoration: "none", whiteSpace: "nowrap",
                border: "1px solid #0d9488",
                transition: "all 0.2s",
              }}
            >
              Lab Prices
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36 }}
            style={{
              display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px", paddingTop: "24px",
              borderTop: "1px solid #e2e8f0"
            }}
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p style={{ fontSize: "20px", fontWeight: 800, color: "#0d9488", lineHeight: 1 }}>{s.value}</p>
                <p style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 500, marginTop: "3px" }}>{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── RIGHT: Clinic card ── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          style={{ flex: "1 1 420px" }}
          className="hidden lg:flex justify-center"
        >
          <div style={{ width: "100%", maxWidth: "360px", position: "relative", marginTop: "24px" }}>

            {/* Top floating badge */}
            <div style={{
              position: "absolute", top: "-14px", left: "16px",
              background: "#fff", borderRadius: "16px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
              border: "1px solid #f1f5f9",
              padding: "8px 14px",
              display: "flex", alignItems: "center", gap: "8px",
              zIndex: 10
            }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e" }} />
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#1e293b", whiteSpace: "nowrap" }}>Live Queue: 3</span>
            </div>

            {/* Main card */}
            <div style={{
              background: "#fff", borderRadius: "24px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.1)",
              border: "1px solid #f1f5f9",
              overflow: "hidden",
              padding: "20px 20px 16px",
            }}>
              {/* Top colour bar */}
              <div style={{
                height: "4px", borderRadius: "4px",
                background: "linear-gradient(90deg, #0d9488, #0284c7, #ef4444)",
                marginBottom: "16px"
              }} />

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                <div>
                  <p style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 500 }}>Al-Khaleej Medical</p>
                  <p style={{ fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Today&apos;s Clinic</p>
                </div>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: "#ccfbf1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Activity style={{ width: 16, height: 16, color: "#0d9488" }} />
                </div>
              </div>

              {[
                { time: "6:00 PM", doc: "Dr. Ahmed Siddiqui", role: "Cardiologist", avail: true },
                { time: "7:30 PM", doc: "Dr. Nadia Farooq", role: "Pediatrician", avail: true },
                { time: "8:00 PM", doc: "Dr. Omar Qadir", role: "General Physician", avail: false },
              ].map((slot) => (
                <div key={slot.doc} style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  padding: "10px", borderRadius: "12px",
                  background: "#f8fafc", border: "1px solid #f1f5f9",
                  marginBottom: "8px"
                }}>
                  <div style={{ width: 30, height: 30, borderRadius: 8, background: "#fff", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Clock style={{ width: 14, height: 14, color: "#0d9488" }} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: "12px", fontWeight: 700, color: "#1e293b", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{slot.doc}</p>
                    <p style={{ fontSize: "11px", color: "#94a3b8" }}>{slot.role} · {slot.time}</p>
                  </div>
                  <span style={{
                    fontSize: "10px", fontWeight: 700,
                    padding: "2px 8px", borderRadius: "99px", flexShrink: 0,
                    background: slot.avail ? "#ecfdf5" : "#fef2f2",
                    color: slot.avail ? "#16a34a" : "#dc2626"
                  }}>
                    {slot.avail ? "Open" : "Full"}
                  </span>
                </div>
              ))}

              <div style={{
                marginTop: "8px", padding: "10px 12px", borderRadius: "12px",
                background: "rgba(13,148,136,0.06)", border: "1px solid rgba(13,148,136,0.15)",
                display: "flex", alignItems: "center", gap: "8px"
              }}>
                <Stethoscope style={{ width: 14, height: 14, color: "#0d9488", flexShrink: 0 }} />
                <p style={{ fontSize: "12px", fontWeight: 600, color: "#0d9488" }}>10 slots available today</p>
              </div>
            </div>

            {/* Bottom floating badge */}
            <div style={{
              position: "absolute", bottom: "-14px", right: "16px",
              background: "#fff", borderRadius: "16px",
              boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
              border: "1px solid #f1f5f9",
              padding: "8px 14px",
              display: "flex", alignItems: "center", gap: "8px",
            }}>
              <Star style={{ width: 14, height: 14, color: "#f59e0b", fill: "#f59e0b", flexShrink: 0 }} />
              <span style={{ fontSize: "12px", fontWeight: 700, color: "#1e293b", whiteSpace: "nowrap" }}>4.9 Rating</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
