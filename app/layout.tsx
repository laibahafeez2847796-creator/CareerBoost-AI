import type { Metadata } from "next";
import { Playfair_Display, Sora, Inter } from "next/font/google";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";
import LuxuryOrbs from "@/components/LuxuryOrbs";
import CursorGlow from "@/components/CursorGlow";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CareerBoost AI — Build a World-Class Career with AI",
  description:
    "Create powerful resumes, optimize LinkedIn profiles, and prepare for interviews using next-generation AI tools designed for professionals.",
  keywords: [
    "AI resume builder",
    "LinkedIn optimizer",
    "interview coach",
    "career roadmap",
    "ATS resume",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${sora.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary relative">
        <LuxuryOrbs />
        <CursorGlow />
        <LoadingScreen />
        <div className="relative z-[2] flex flex-col flex-1">{children}</div>
      </body>
    </html>
  );
}
