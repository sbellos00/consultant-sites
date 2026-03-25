import type { Metadata } from "next";
import { Geist_Mono, Bebas_Neue, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Bebas Neue - bold, condensed display font perfect for massive headlines
const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
});

// Playfair Display - elegant serif for brand name
const playfairDisplay = Playfair_Display({
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Caldera Turbo | Turn Your LinkedIn Into a Website",
  description:
    "We'll turn your LinkedIn profile into a full website, no effort from your side. Stand out from the LinkedIn crowd.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistMono.variable} ${bebasNeue.variable} ${playfairDisplay.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
