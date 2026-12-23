import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MotionProvider from "@/components/MotionProvider";
import { BRAND_NAME, SITE_URL, TAGLINE } from "@/lib/constants";
import { THEME_COLOR, THEME_SCRIPT } from "@/lib/theme";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Authentic cultural, spiritual, and customized private guiding services across Bhutan, led by Tshewang — a guide with a BA in History and Buddhism and 18+ years of experience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${BRAND_NAME} | ${TAGLINE}`,
  description: DESCRIPTION,
  applicationName: BRAND_NAME,
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} | ${TAGLINE}`,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/tigers-nest-monastery-cliff.jpg",
        width: 1200,
        height: 900,
        alt: "Tiger's Nest Monastery built into a sheer cliff in Bhutan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} | ${TAGLINE}`,
    description: DESCRIPTION,
    images: ["/images/tigers-nest-monastery-cliff.jpg"],
  },
};

export const viewport: Viewport = {
  // Follows the device until a visitor picks a theme (see THEME_SCRIPT).
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
  colorScheme: "light dark",
};

/**
 * Runs before first paint, without waiting for React. Adds `.js` to <html>
 * (which turns on the reveal styles) and reveals [data-reveal] elements as
 * they approach the viewport, including ones added after client navigation.
 */
const REVEAL_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');
if(!('IntersectionObserver' in window)||!('MutationObserver' in window)){d.classList.remove('js');return;}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.setAttribute('data-shown','');io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px'});
function watch(n){if(n.nodeType!==1)return;if(n.matches('[data-reveal]:not([data-shown])'))io.observe(n);n.querySelectorAll('[data-reveal]:not([data-shown])').forEach(function(el){io.observe(el);});}
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(watch);});}).observe(d,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',function(){watch(document.body);});})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${inter.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col bg-cream-50 text-navy-950">
        <a
          href="#main"
          className="sr-only z-[80] rounded-full bg-gold-400 px-5 py-3 font-semibold text-ink-fixed focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </MotionProvider>
      </body>
    </html>
  );
}
