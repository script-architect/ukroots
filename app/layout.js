import { Gilda_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import JsonLd from "@/components/JsonLd";
import { WhatsApp } from "@/components/BrandIcons";
import { SITE, waLink } from "@/lib/site";
import { resortLd } from "@/lib/seo";

const serif = Gilda_Display({ subsets: ["latin"], weight: "400", variable: "--font-gilda", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  category: "travel",
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export const viewport = { themeColor: "#14171d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Loader />
        <a href="#main" className="skip">Skip to content</a>
        <div className="progress" aria-hidden="true" />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <a
          href={waLink("Hello Ukroots! I'd like to plan a stay.")} className="wa-float"
          target="_blank" rel="noopener noreferrer" aria-label="Chat with Ukroots on WhatsApp"
        >
          <WhatsApp size={28} />
        </a>
        <JsonLd data={resortLd} />
      </body>
    </html>
  );
}
