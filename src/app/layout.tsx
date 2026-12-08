import type { Metadata, Viewport } from "next";
import { Figtree, Instrument_Serif } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
});

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Kiran Chukkapalli",
    template: "%s · Kiran Chukkapalli",
  },
  description:
    "Kiran Chukkapalli is an artist and humanitarian. He founded Think Peace and the Refugee Aid Project, and he is the creative force behind Stateless.",
};

export const viewport: Viewport = {
  themeColor: "#e8922a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kiran Chukkapalli",
    jobTitle: "Humanitarian, artist and author",
    description:
      "Founder of Think Peace and the Refugee Aid Project, and the creative force behind Stateless.",
    sameAs: [
      "https://x.com/chukkapalli17",
      "https://www.facebook.com/chukkapalli17/",
      "https://www.instagram.com/chukkapalli17/",
      "https://www.linkedin.com/in/kiran-chukkapalli-58852822a",
    ],
  };

  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
