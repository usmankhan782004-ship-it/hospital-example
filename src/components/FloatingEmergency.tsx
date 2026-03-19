"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, X } from "lucide-react";

const WHATSAPP_NUMBER = "923001234567";
const PHONE_NUMBER = "tel:+922112345678";
const WA_MESSAGE = encodeURIComponent(
  "🚨 EMERGENCY: I need urgent medical assistance. Please respond immediately."
);

export function FloatingEmergency() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Trigger button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: "spring", stiffness: 300 }}
        onClick={() => setOpen(!open)}
        className="pulse-emergency fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-red-600 text-white shadow-xl flex items-center justify-center hover:bg-red-700 transition-colors"
        aria-label="Emergency Contact"
      >
        <Phone className="w-6 h-6" />
      </motion.button>

      {/* Popup panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 bg-white rounded-3xl shadow-2xl border border-slate-100 w-72 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-red-600 px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <p className="text-white font-bold text-sm">Emergency Contact</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-white/80 hover:text-white"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 space-y-3">
              <p className="text-xs text-slate-500 font-medium">
                For life-threatening cases, call directly or message us on WhatsApp.
              </p>

              {/* Direct Call */}
              <a
                href={PHONE_NUMBER}
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-red-50 border border-red-100 hover:bg-red-100 transition-colors group"
              >
                <div className="w-9 h-9 rounded-xl bg-red-600 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-red-700">Emergency Call</p>
                  <p className="text-xs text-red-500">021-1234-5678 (24/7)</p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WA_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#25D366]/8 border border-[#25D366]/20 hover:bg-[#25D366]/15 transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-[#25D366] flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">WhatsApp Emergency</p>
                  <p className="text-xs text-slate-500">Instant response team</p>
                </div>
              </a>

              <p className="text-[10px] text-slate-400 text-center">
                Al-Khaleej Emergency is open 24 hours, 7 days a week.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
