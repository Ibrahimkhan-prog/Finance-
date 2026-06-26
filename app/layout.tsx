import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Apex Wealth Advisory | Private Financial Planning",
  description:
    "Independent financial advisory practice helping professionals, families, and business owners build, protect, and transfer wealth with clarity. CFP and CLU certified advisors.",
  keywords: [
    "financial advisor",
    "wealth management",
    "retirement planning",
    "life insurance",
    "estate planning",
    "tax strategy",
    "private advisory",
  ],
  authors: [{ name: "Apex Wealth Advisory" }],
  openGraph: {
    title: "Apex Wealth Advisory | Private Financial Planning",
    description:
      "Independent advisory practice dedicated to protecting what you've built, growing what you have, and leaving behind what you intend.",
    type: "website",
    locale: "en_CA",
    url: "https://apexwealth.ca",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Wealth Advisory | Private Financial Planning",
    description:
      "Independent advisory practice dedicated to protecting what you've built.",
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
              "@type": "FinancialService",
              name: "Apex Wealth Advisory",
              description:
                "Independent financial advisory practice — wealth management, retirement planning, insurance, estate planning, and tax strategy.",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1200 McGill College Ave, Suite 1100",
                addressLocality: "Montréal",
                addressRegion: "QC",
                postalCode: "H3B 4G7",
                addressCountry: "CA",
              },
              telephone: "+15145550180",
              email: "hello@apexwealth.ca",
              url: "https://apexwealth.ca",
              foundingDate: "2015",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
