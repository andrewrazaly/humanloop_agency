import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, Inter, Nanum_Pen_Script } from "next/font/google";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { mainNav } from "@/lib/nav";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const mono = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono", preload: false });
const pen = Nanum_Pen_Script({ subsets: ["latin"], weight: "400", variable: "--font-pen", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Humanloop | AI & Automation Agency, Brisbane", template: "%s | Humanloop" },
  description: site.description,
  openGraph: { type: "website", siteName: "Humanloop", locale: "en_AU", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Humanloop. The agent does the work. You sign it off." }] },
  // Set this in Vercel if you verify Search Console with an HTML tag.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

/** Google Analytics (GA4), web stream 8257547857. */
const GA_ID = "G-09GMMKF2HM";

const organisation = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  description: site.description,
  image: `${site.url}/og.png`,
  areaServed: "AU",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: "QLD",
    addressCountry: "AU",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <head>
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
          }}
        />
      </head>
      <body className={`bg-black ${inter.className} ${display.variable} ${mono.variable} ${pen.variable} antialiased`}>
        <a href="#main" className="sr-only z-[60] bg-sage px-5 py-3 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header nav={mainNav} />
        <main id="main" className="on-dark min-h-screen bg-black text-white relative flow-root overflow-x-clip">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisation) }} />
      </body>
    </html>
  );
}
