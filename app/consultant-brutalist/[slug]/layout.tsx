import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  title: "Consultant Website",
  description: "Professional consultant services",
};

export default function ConsultantTemplateBrutalistLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="brutalist-template antialiased">
      {children}
    </div>
  );
}


