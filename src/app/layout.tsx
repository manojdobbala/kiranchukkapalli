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

const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "http://localhost:3000"),
);

const description =
  "Kiran Chukkapalli is an artist and humanitarian. He founded Think Peace and the Refugee Aid Project, and he is the creative force behind Stateless.";

const shareImage = {
  url: "/images/og.jpg",
  width: 1200,
  height: 630,
  alt: "Kiran Chukkapalli seated in meditation, in saffron cloth and a yellow shawl",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Kiran Chukkapalli",
    template: "%s · Kiran Chukkapalli",
  },
  description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kiran Chukkapalli",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [shareImage.url],
  },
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
