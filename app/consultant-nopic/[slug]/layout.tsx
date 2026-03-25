import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./styles.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Consultant Website",
  description: "Professional consultant website",
};

export default function NopicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className={`${inter.variable}`}>{children}</div>;
}
