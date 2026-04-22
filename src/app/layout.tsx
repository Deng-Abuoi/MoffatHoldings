import type { Metadata } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Moffat Holdings | Premium Real Estate in Nairobi",
  description:
    "Discover luxury apartments for rent and sale in Nairobi's prime neighborhoods — Kileleshwa, Kilimani, Westlands & Lavington. Contact us on WhatsApp.",
  keywords: "real estate Nairobi, apartments for rent Nairobi, apartments for sale Nairobi, Kileleshwa, Westlands, Kilimani, Lavington",
  openGraph: {
    title: "Moffat Holdings | Premium Real Estate in Nairobi",
    description: "Luxury apartments for rent and sale in Nairobi's finest neighborhoods.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
