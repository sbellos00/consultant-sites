import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "../../laurie-gagnon/styles.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Consultant Website",
  description: "A beautiful, professional consultant website.",
};

export default function ConsultantTemplateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${playfairDisplay.variable} font-sans antialiased`}>
      {children}
    </div>
  );
}

