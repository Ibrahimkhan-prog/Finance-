import type { Metadata } from "next";
import "./globals.css";
import Disclaimer from "@/components/Disclaimer";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CallPopup from "@/components/CallPopup";
import ScrollToTop from "@/components/ui/ScrollToTop";

export const metadata: Metadata = {
  title: "DemoDrive | Demo Car Insurance Website",
  description: "A demo website. Not a real company.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Disclaimer />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CallPopup />
        <ScrollToTop />
      </body>
    </html>
  );
}