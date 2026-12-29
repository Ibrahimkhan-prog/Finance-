import type { Metadata } from "next";
import "./globals.css";
import Disclaimer from "@/components/Disclaimer";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CallPopup from "@/components/CallPopup";
import ScrollToTop from "@/components/ui/ScrollToTop";

export const metadata: Metadata = {
  title: "PlansTrack | Independent Insurance Advice",
  description:
    "PlansTrack offers honest, independent life insurance plans tailored to your family, your life, and your budget. Serving clients across Canada.",
  keywords: [
    "life insurance",
    "term life insurance",
    "critical illness insurance",
    "independent insurance advisor",
    "family insurance Canada",
    "insurance advisor Montreal",
  ],
  authors: [{ name: "PlansTrack" }],
  openGraph: {
    title: "PlansTrack | Independent Insurance Advice",
    description:
      "Honest, independent life insurance plans tailored to your family, your life, and your budget.",
    type: "website",
    locale: "en_CA",
    url: "https://finance-five-gray.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "PlansTrack | Independent Insurance Advice",
    description:
      "Honest, independent life insurance plans tailored to your family, your life, and your budget.",
  },
  robots: {
    index: true,
    follow: true,
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "InsuranceAgency",
              name: "PlansTrack",
              description:
                "Independent insurance advisor helping Canadian families get the right life insurance coverage.",
              addressLocality: "Montreal",
              addressRegion: "QC",
              addressCountry: "CA",
              email: "huroonahmed21@gmail.com",
              telephone: "+1-601-552-3009",
              url: "https://finance-five-gray.vercel.app",
            }),
          }}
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