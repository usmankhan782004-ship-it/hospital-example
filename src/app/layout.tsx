import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: "Al-Khaleej Medical Complex | North Karachi",
  description:
    "PMDC Verified Specialists, 24/7 Emergency, Digital Lab Reports. Advanced medical care minutes away in North Karachi. Book your appointment today.",
  keywords:
    "clinic north karachi, doctor appointment karachi, PMDC verified specialist, lab reports karachi, medical complex north karachi",
  openGraph: {
    title: "Al-Khaleej Medical Complex | North Karachi",
    description: "Advanced Care, Minutes Away in North Karachi.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-jakarta)]">
        {children}
      </body>
    </html>
  );
}
