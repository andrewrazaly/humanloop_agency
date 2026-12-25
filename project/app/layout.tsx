import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Mono, Inter, Nanum_Pen_Script } from "next/font/google";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { JsonLd } from "@/components/site/json-ld";
import { mainNav } from "@/lib/nav";
import { organisationSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });
const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const mono = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--font-mono", preload: false });
const pen = Nanum_Pen_Script({ subsets: ["latin"], weight: "400", variable: "--font-pen", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Humanloop | AI & Automation Agency, Brisbane", template: "%s | Humanloop" },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: "Humanloop",
    locale: "en_AU",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Humanloop. The agent does the work. You sign it off." }],
  },
  // Set this in Vercel if you verify Search Console with an HTML tag.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

/** Pages refresh at most once an hour, so an article appears on its date without a deploy. See lib/posts.ts */
export const revalidate = 3600;

/**
 * Tells Analytics when someone taps a phone, text or email link. It sends which
 * kind and nothing else. Mark the three as key events in Analytics to count them as leads.
 */
const contactClicks = `document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="sms:"],a[href^="mailto:"]');
  if (a) gtag('event', { 'tel:': 'contact_call', 'sms:': 'contact_text', 'mailto:': 'contact_email' }[a.protocol]);
});`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <head>
        {/* Google Analytics snippet, as supplied for web stream 8257547857. */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=G-09GMMKF2HM" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script dangerouslySetInnerHTML={{ __html: contactClicks }} />
      </head>
      <body className={`bg-black ${inter.className} ${display.variable} ${mono.variable} ${pen.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only z-[60] bg-sage px-5 py-3 font-semibold text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header nav={mainNav} />
        <main id="main" className="on-dark min-h-screen bg-black text-white relative flow-root overflow-x-clip">
          {children}
        </main>
        <Footer />
        <JsonLd data={organisationSchema} />
      </body>
    </html>
  );
}
