import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./styles.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Consultant Website",
  description: "A clean, minimal consultant website.",
};

export default function ConsultantTemplateMinimalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${spaceGrotesk.variable} font-sans antialiased`}>
      {children}
    </div>
  );
}
