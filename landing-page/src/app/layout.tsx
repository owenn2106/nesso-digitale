import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/app/components/header";
import { Footer } from "@/app/components/footer";
import { StructuredData } from "@/app/components/structured-data";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["200", "400", "500", "600", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://nessodigitale.com'),
  title: {
    default: 'Nesso Digitale Lab',
    template: '%s | Nesso Digitale Lab',
  },
  description: 'Digital innovation lab for brands that move forward',
  keywords: ['digital innovation', 'web development', 'branding', 'digital transformation', 'digital agency', 'Italy'],
  authors: [{ name: 'Nesso Digitale Lab' }],
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'Nesso Digitale Lab',
    title: 'Nesso Digitale Lab',
    description: 'Digital innovation lab for brands that move forward',
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: 'Nesso Digitale Lab' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nesso Digitale Lab',
    description: 'Digital innovation lab for brands that move forward',
    images: ['/og-image.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <head>
        <StructuredData />
      </head>
      <body
        className={`${plusJakartaSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
