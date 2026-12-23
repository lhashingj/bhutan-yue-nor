import type { Metadata } from "next";
import FestivalCalendar from "@/components/FestivalCalendar";
import PageBanner from "@/components/PageBanner";
import { BRAND_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Festival Calendar | ${BRAND_NAME}`,
  description:
    "Bhutan's festival and public holiday calendar for 2026-2027 — Tshechus in Paro, Thimphu, Punakha, and Bumthang, plus the Black-Necked Crane Festival, guided by Tshewang.",
  openGraph: {
    title: `Festival Calendar | ${BRAND_NAME}`,
    images: ["/images/tigers-nest-monastery-cliff.jpg"],
  },
};

export default function FestivalCalendarPage() {
  return (
    <div className="bg-cream-50">
      <PageBanner
        eyebrow="Festival Calendar"
        title="Bhutan Festival & Holiday Calendar"
        videoSlug="festival-masked-dance"
        videoAlt="Dancers in a packed festival courtyard"
      >
        <p>
          Time your trip around a Tshechu — Bhutan&apos;s masked-dance festivals held in dzong
          courtyards across the kingdom — with 2026–2027 dates for Paro, Thimphu, Punakha,
          Bumthang, and Phobjikha.
        </p>
      </PageBanner>

      <FestivalCalendar />
    </div>
  );
}
