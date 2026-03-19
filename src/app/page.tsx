import { Navbar } from "@/components/Navbar";
import { ClinicHero } from "@/components/ClinicHero";
import { DoctorGrid } from "@/components/DoctorGrid";
import { BentoFeatures } from "@/components/BentoFeatures";
import { AppointmentForm } from "@/components/AppointmentForm";
import { FloatingEmergency } from "@/components/FloatingEmergency";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <ClinicHero />
        <DoctorGrid />
        <BentoFeatures />
        <AppointmentForm />
      </main>
      <Footer />
      <FloatingEmergency />
    </>
  );
}
