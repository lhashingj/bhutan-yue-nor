export const BRAND_SHORT = "Yue Nor";
export const BRAND_NAME = "Yue Nor Tours and Travel";
export const TAGLINE = "Your Gateway to Happiness";
/**
 * The site's public address, used for social-sharing links. On Vercel this
 * follows the project's production domain automatically; the fallback is the
 * intended new address once the project is renamed to "yue-nor".
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://yue-nor.vercel.app";

export const WHATSAPP_NUMBER = "97517607848";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_INQUIRY_URL = `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(
  "Hello Tshewang, I am interested in hiring you as a guide for my trip to Bhutan."
)}`;

export const CONTACT = {
  whatsappDisplay: "+975 17607848",
  email: "whisky038@gmail.com",
  location: "Paro / Thimphu, Kingdom of Bhutan",
};

export const NAV_LINKS = [
  { label: "About Tshewang", short: "About", href: "/#about", section: "about" },
  { label: "Guiding Services", short: "Services", href: "/#services", section: "services" },
  { label: "Credentials", short: "Credentials", href: "/#credentials", section: "credentials" },
  { label: "Gallery", short: "Gallery", href: "/gallery", section: "gallery" },
  { label: "Festival Calendar", short: "Festivals", href: "/festival-calendar", section: "festival-calendar" },
  { label: "Contact", short: "Contact", href: "/#contact", section: "contact" },
];
