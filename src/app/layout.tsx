import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Colour Galaxy | Automotive & Industrial Paint Solutions | Pune",
  description:
    "The Colour Galaxy is a premier paint and allied products business in Pimpri-Chinchwad, Pune. Specializing in Automotive Paints, Refinish, Industrial Coatings, Abrasives, and Colour Matching Solutions.",
  keywords: [
    "The Colour Galaxy",
    "Automotive Paints Pune",
    "Pimpri-Chinchwad Paint Solutions",
    "3M Products Pune",
    "Norton Abrasives Pune",
    "Automotive Refinishing",
    "Industrial Paints",
    "Colour Matching Solutions",
  ],
  openGraph: {
    title: "The Colour Galaxy | Automotive & Industrial Paint Solutions | Pune",
    description:
      "Premier stockist of automotive refinish systems, 3M, Norton abrasives, and computerized shade matching in Pimpri-Chinchwad, Pune.",
    url: "https://thecolourgalaxy.com",
    siteName: "The Colour Galaxy",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Colour Galaxy | Automotive & Industrial Paint Solutions | Pune",
    description:
      "Premier stockist of automotive refinish systems, 3M, Norton abrasives, and computerized shade matching in Pimpri-Chinchwad, Pune.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#111111]">
        {children}
      </body>
    </html>
  );
}
