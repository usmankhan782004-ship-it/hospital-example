"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Calendar, Clock, CheckCircle2, ChevronRight, ChevronLeft, AlertCircle } from "lucide-react";

const specialties = [
  "General Physician",
  "Cardiologist",
  "Pediatrician",
  "Gynecologist",
  "Orthopedic Surgeon",
  "Dermatologist",
];

const doctorsBySpecialty: Record<string, string[]> = {
  "General Physician": ["Dr. Omar Qadir"],
  Cardiologist: ["Dr. Ahmed Siddiqui"],
  Pediatrician: ["Dr. Nadia Farooq"],
  Gynecologist: ["Dr. Sara Malik"],
  "Orthopedic Surgeon": ["Dr. Imran Baig"],
  Dermatologist: ["Dr. Fatima Zahra"],
};

const timeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM",
];

type FormData = {
  name: string;
  age: string;
  specialty: string;
  doctor: string;
  date: string;
  slot: string;
};

const steps = [
  { id: 1, label: "Info", icon: User },
  { id: 2, label: "Specialty", icon: Calendar },
  { id: 3, label: "Time", icon: Clock },
];

export function AppointmentForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "", age: "", specialty: "", doctor: "", date: "", slot: "",
  });
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const update = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep = () => {
    const newErrors: Partial<FormData> = {};
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.age.trim()) newErrors.age = "Age required";
      else if (isNaN(Number(formData.age)) || Number(formData.age) < 1 || Number(formData.age) > 120)
        newErrors.age = "Invalid age";
    }
    if (currentStep === 2) {
      if (!formData.specialty) newErrors.specialty = "Select a specialty";
      if (!formData.doctor) newErrors.doctor = "Select a doctor";
    }
    if (currentStep === 3) {
      if (!formData.date) newErrors.date = "Select a date";
      if (!formData.slot) newErrors.slot = "Select a slot";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const next = () => { if (validateStep()) setCurrentStep((s) => Math.min(s + 1, 3)); };
  const back = () => setCurrentStep((s) => Math.max(s - 1, 1));
  const submit = () => { if (validateStep()) setConfirmed(true); };

  const doctors = formData.specialty ? (doctorsBySpecialty[formData.specialty] ?? []) : [];

  const inputGroupClass = "relative mb-6";
  const labelClass = "block text-[13px] font-bold text-slate-700 mb-2 pl-1";
  
  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-2xl border text-[#0f172a] text-sm font-semibold placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
      errors[field]
        ? "border-red-300 focus:ring-red-100 bg-red-50/50"
        : "border-slate-200 focus:ring-[#0d9488]/20 focus:border-[#0d9488] bg-[#f8fafc] hover:bg-white"
    }`;

  const defaultDate = new Date().toISOString().split("T")[0];

  return (
    <section id="appointment" className="py-24 bg-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-50 rounded-full blur-[100px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#0d9488]/5 rounded-full blur-[100px] opacity-60 pointer-events-none" />

      <div className="w-full max-w-2xl mx-auto relative z-10 pb-16" style={{ paddingLeft: "20px", paddingRight: "20px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span
            style={{ padding: "6px 24px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
            className="gap-2 rounded-full bg-red-50 text-red-600 border border-red-100 text-[11px] font-bold uppercase tracking-wider mb-4 shadow-sm"
          >
            <AlertCircle className="w-3.5 h-3.5" />
            Fast Booking
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] mb-3">
            Book Appointment
          </h2>
          <p className="text-slate-500 text-sm">
            Reserve your slot instantly. No hidden fees.
          </p>
        </motion.div>

        {/* Form panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden"
        >
          {/* Progress header */}
          <div className="flex bg-slate-50/50 border-b border-slate-100 p-2">
            {steps.map((step) => {
              const Icon = step.icon;
              const isActive = currentStep === step.id;
              const isDone = currentStep > step.id;
              return (
                <div
                  key={step.id}
                  className={`flex-1 flex flex-col items-center py-3 text-xs font-bold transition-all rounded-xl relative ${
                    isActive
                      ? "text-red-600 bg-white shadow-sm"
                      : isDone
                      ? "text-[#0d9488]"
                      : "text-slate-400"
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center mb-1.5 transition-all ${
                      isDone
                        ? "bg-[#0d9488] text-white"
                        : isActive
                        ? "bg-red-100 text-red-600"
                        : "bg-slate-200/50 text-slate-400"
                    }`}
                  >
                    {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                  </div>
                  <span>{step.label}</span>
                </div>
              );
            })}
          </div>

          {/* Form container */}
          <div className="p-6 sm:p-8 min-h-[340px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={inputGroupClass}>
                    <label className={labelClass}>Patient Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Muhammad Ali"
                      value={formData.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={inputClass("name")}
                    />
                    {errors.name && <p className="absolute -bottom-5 left-1 text-[11px] font-bold text-red-500">{errors.name}</p>}
                  </div>
                  <div className={inputGroupClass}>
                    <label className={labelClass}>Patient Age</label>
                    <input
                      type="number"
                      placeholder="e.g. 35"
                      value={formData.age}
                      onChange={(e) => update("age", e.target.value)}
                      className={inputClass("age")}
                      min="1"
                      max="120"
                    />
                    {errors.age && <p className="absolute -bottom-5 left-1 text-[11px] font-bold text-red-500">{errors.age}</p>}
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={inputGroupClass}>
                    <label className={labelClass}>Select Specialty</label>
                    <div className="relative">
                      <select
                        value={formData.specialty}
                        onChange={(e) => { update("specialty", e.target.value); update("doctor", ""); }}
                        className={`${inputClass("specialty")} appearance-none`}
                      >
                        <option value="">— Select Specialty —</option>
                        {specialties.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
                    </div>
                    {errors.specialty && <p className="absolute -bottom-5 left-1 text-[11px] font-bold text-red-500">{errors.specialty}</p>}
                  </div>
                  
                  <div className={inputGroupClass}>
                    <label className={labelClass}>Available Doctors</label>
                    <div className="relative">
                      <select
                        value={formData.doctor}
                        onChange={(e) => update("doctor", e.target.value)}
                        disabled={!formData.specialty}
                        className={`${inputClass("doctor")} appearance-none disabled:opacity-60 disabled:cursor-not-allowed`}
                      >
                        <option value="">— Choose Doctor —</option>
                        {doctors.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                      <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 rotate-90 pointer-events-none" />
                    </div>
                    {errors.doctor && <p className="absolute -bottom-5 left-1 text-[11px] font-bold text-red-500">{errors.doctor}</p>}
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className={inputGroupClass}>
                    <label className={labelClass}>Date of Visit</label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => update("date", e.target.value)}
                      min={defaultDate}
                      className={inputClass("date")}
                    />
                    {errors.date && <p className="absolute -bottom-5 left-1 text-[11px] font-bold text-red-500">{errors.date}</p>}
                  </div>
                  
                  <div className={inputGroupClass}>
                    <label className={labelClass}>Select Time Slot</label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {timeSlots.map((slot) => {
                        const isSelected = formData.slot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => update("slot", slot)}
                            style={{ padding: "12px 8px" }}
                            className={`flex items-center justify-center rounded-xl text-[12px] font-bold transition-all border shadow-sm ${
                              isSelected
                                ? "bg-red-600 text-white border-red-600 shadow-sm"
                                : "bg-white text-slate-600 border-slate-200 hover:border-red-300 hover:text-red-500"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.slot && <p className="absolute -bottom-5 left-1 text-[11px] font-bold text-red-500">{errors.slot}</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={back}
                disabled={currentStep === 1}
                className="flex items-center gap-1.5 px-4 py-3 rounded-xl text-slate-500 text-sm font-bold hover:bg-slate-100 disabled:opacity-0 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>

              {currentStep < 3 ? (
                <button
                  onClick={next}
                  style={{ padding: "14px 40px" }}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-[#0f172a] text-white text-[14px] font-bold hover:bg-slate-800 transition-colors shadow-sm"
                >
                  Continue
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={submit}
                  style={{ padding: "14px 40px" }}
                  className="flex items-center justify-center gap-1.5 rounded-full bg-red-600 text-white text-[14px] font-bold hover:bg-red-700 transition-colors shadow-sm"
                >
                  Confirm
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 px-6"
            onClick={() => setConfirmed(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Confetti backdrop */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-full blur-[20px]" />
              
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center mb-5 relative z-10">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>

              <h3 className="text-xl font-extrabold text-[#0f172a] mb-2 relative z-10">
                Booking Confirmed!
              </h3>
              <p className="text-slate-500 text-sm mb-6 leading-relaxed relative z-10">
                Your slot is reserved. Our staff will call you shortly on that number to verify details.
              </p>

              <div className="bg-[#f8fafc] border border-slate-100 rounded-2xl p-4 text-left mb-6 space-y-3 relative z-10">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Patient</span>
                  <span className="text-sm font-bold text-[#0f172a] truncate pl-4">{formData.name}</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Doctor</span>
                  <span className="text-sm font-bold text-[#0f172a] truncate pl-4">{formData.doctor}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Slot</span>
                  <span className="text-sm font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-md border border-red-100">{formData.date} · {formData.slot}</span>
                </div>
              </div>

              <button
                onClick={() => { setConfirmed(false); setCurrentStep(1); setFormData({ name: "", age: "", specialty: "", doctor: "", date: "", slot: "" }); }}
                className="w-full py-3.5 rounded-xl bg-[#0f172a] text-white font-bold text-sm hover:bg-slate-800 transition-colors shadow-md relative z-10"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
