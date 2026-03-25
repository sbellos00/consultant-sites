import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./styles.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Laurie Gagnon | Education Consultant",
  description: "Partnering with schools, districts, and education organizations to design and implement equitable, competency-based learning systems. 20+ years of experience in K-12 transformation.",
  openGraph: {
    title: "Laurie Gagnon | Education Consultant",
    description: "Partnering with schools, districts, and education organizations to design and implement equitable, competency-based learning systems.",
    type: "website",
  },
};

export default function LaurieGagnonLayout({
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

