import type { ReactNode } from "react";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const bodyFont = Manrope({ subsets: ["latin"], variable: "--font-body" });
const headingFont = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading" });

export const metadata = {
  title: "GFC Showcase | Premium Home Appliances",
  description: "Experience GFC's premium ceiling fans, air coolers, and washing machines. Three decades of innovation in Pakistan.",
  keywords: "GFC, ceiling fans, air coolers, washing machines, Pakistan, home appliances",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${bodyFont.variable} ${headingFont.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
