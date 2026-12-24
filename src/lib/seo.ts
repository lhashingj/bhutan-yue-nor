import type { Metadata } from "next";
import { BRAND_NAME, CONTACT, SITE_URL, TAGLINE, WHATSAPP_NUMBER } from "@/lib/constants";

type PageSeo = {
  path: string; // "/" or "/gallery"
  title: string;
  description: string;
  image: string; // /share/<name>.jpg (1200x630)
  imageAlt: string;
};

/** Title, description, canonical address and share image for one page. */
export function pageMetadata({ path, title, description, image, imageAlt }: PageSeo): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      url,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Structured data for the business, using only facts shown on the site. */
export const BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${SITE_URL}/#business`,
  name: BRAND_NAME,
  alternateName: "Yue Nor",
  slogan: TAGLINE,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/yue-nor-logo-icon.svg`,
  image: `${SITE_URL}/share/home.jpg`,
  description:
    "Cultural, spiritual and customized private guiding across Bhutan, led by Tshewang, a guide with a BA in History and Buddhism and more than 18 years of experience.",
  telephone: `+${WHATSAPP_NUMBER}`,
  email: CONTACT.email,
  address: { "@type": "PostalAddress", addressLocality: "Paro / Thimphu", addressCountry: "BT" },
  areaServed: { "@type": "Country", name: "Bhutan" },
  founder: { "@type": "Person", name: "Tshewang", jobTitle: "Cultural guide" },
};
