import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Colour Galaxy | Automotive & Industrial Paint Solutions | Pune",
  description:
    "The Colour Galaxy is a premier paint and allied products business in Pimpri-Chinchwad, Pune. Specializing in Automotive Paints, Refinish, Industrial Coatings, Abrasives, and Colour Matching Solutions.",
  keywords: [
    "The Colour Galaxy",
    "Automotive Paints Pune",
    "Pimpri-Chinchwad Paint Solutions",
    "3M Products",
    "Norton Abrasives",
    "Automotive Refinishing",
    "Industrial Paints",
    "Colour Matching Solutions",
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
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#0D0E14] font-sans antialiased selection:bg-[#F36F21]/20 selection:text-[#532C8C]">
        {children}
      </body>
    </html>
  );
}
