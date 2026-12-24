import type { Metadata } from "next";
import FestivalCalendar from "@/components/FestivalCalendar";
import PageBanner from "@/components/PageBanner";
import { BRAND_NAME } from "@/lib/constants";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/festival-calendar",
  title: `Festival Calendar | ${BRAND_NAME}`,
  description:
    "Bhutan's festival and public holiday calendar for 2026 and 2027: Tshechus in Thimphu, Paro and Punakha, the Black-Necked Crane Festival and more, with dates marked when still to be confirmed.",
  image: "/share/festival-calendar.jpg",
  imageAlt: "Dancers at a Bhutanese tsechu festival",
});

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
