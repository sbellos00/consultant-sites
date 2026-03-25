import type { Metadata } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./styles.css";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"], // Use variable font features for character
});

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Consultant Website",
  description: "A bold, editorial consultant website.",
};

export default function ConsultantTemplateRefinedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${fraunces.variable} ${geist.variable} font-sans antialiased`}>
      {children}
    </div>
  );
}
