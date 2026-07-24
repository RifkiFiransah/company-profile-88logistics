import { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import "./styles.css";
import { Toaster } from "@/components/ui/sonner";
import { AOSInit } from "@/components/site/AOSInit";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-heading" });

export const metadata: Metadata = {
  title: "PT. Delapan Delapan Logistics — Integrated Cold Chain Logistics",
  description: "Solusi transportasi, distribusi, dan cold storage terpercaya",
  keywords: [
    "88 logistics",
    "delapan delapan logistics",
    "logistik 88",
    "88logistics",
    "PT. Delapan Delapan Logistics",
    "PT 88 logistics",
    "Logistics Indonesia",
    "Logistics Jawa Barat",
    "Logistics Kuningan",
  ],
  icons: {
    icon: "/img/delapanlogo.ico", // Pastikan file logo di public/favicon.ico
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "PT. Delapan Delapan Logistics",
    url: "https://company.delapandelapanlogistics.com",
    logo: "https://company.delapandelapanlogistics.com/favicon.ico",
    keywords: [
      "88 logistics",
      "delapan delapan logistics",
      "logistik 88",
      "88logistics",
      "PT 88 logistics",
      "Logistics Indonesia",
      "Logistics Jawa Barat",
      "Logistics Kuningan",
    ],
  };

  return (
    <html lang="id" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-linear-to-b from-blue-50 to-white font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AOSInit />
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}
