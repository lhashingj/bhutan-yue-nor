/**
 * Sample journeys and "Before you travel" facts.
 * Visa, fee, season and flight facts come only from official Bhutan tourism
 * pages (Tourism Council of Bhutan, bhutan.travel). Nothing here is a price.
 */
export const FACTS_CHECKED = "24 December 2026";

export const SOURCES = {
  visa: { label: "Tourism Council of Bhutan: Visa", url: "https://bhutan.travel/visa" },
  faqs: { label: "Tourism Council of Bhutan: FAQs", url: "https://bhutan.travel/faqs" },
  seasons: {
    label: "Tourism Council of Bhutan: Why Bhutan is an all-year-round destination",
    url: "https://bhutan.travel/journal/editorial/why-bhutan-is-an-all-year-round-destination",
  },
  dot: { label: "Department of Tourism: Visitor Q&A", url: "https://www.tourism.gov.bt/announcements/visitor-questions-and-answers" },
  immigration: { label: "Department of Immigration portal", url: "https://immi.gov.bt/home/" },
} as const;

export type Journey = {
  id: string;
  days: number;
  title: string;
  summary: string;
  photo: string;
  route: string[];
  itinerary: { day: string; text: string }[];
};

export const JOURNEYS: Journey[] = [
  {
    id: "five-day",
    days: 5,
    title: "Western Bhutan highlights",
    summary: "Paro, Thimphu and Punakha: the dzongs, the Tiger's Nest and a first taste of the valleys.",
    photo: "tigers-nest-monastery-cliff",
    route: ["Paro", "Thimphu", "Punakha"],
    itinerary: [
      { day: "Day 1", text: "Arrive in Paro. Rinpung Dzong and a walk through Paro town." },
      { day: "Day 2", text: "The walk up to Tiger's Nest Monastery (Paro Taktsang)." },
      { day: "Day 3", text: "To Thimphu: Buddha Dordenma, the National Memorial Chorten and Trashi Chhoe Dzong." },
      { day: "Day 4", text: "Over Dochula Pass and its 108 chortens to Punakha: Punakha Dzong and the suspension bridge." },
      { day: "Day 5", text: "Back to Paro for departure." },
    ],
  },
  {
    id: "seven-day",
    days: 7,
    title: "Culture and river valleys",
    summary: "More time in the temples, plus Phobjikha and a day on the Mo Chhu river.",
    photo: "punakha-dzong-riverside-dusk",
    route: ["Paro", "Thimphu", "Punakha", "Phobjikha"],
    itinerary: [
      { day: "Day 1", text: "Arrive in Paro. Rinpung Dzong and Paro town." },
      { day: "Day 2", text: "Tiger's Nest Monastery." },
      { day: "Day 3", text: "To Thimphu: Buddha Dordenma, the National Memorial Chorten and Trashi Chhoe Dzong." },
      { day: "Day 4", text: "Dochula Pass to Punakha: Punakha Dzong and Khamsum Yulley Namgyal Chorten." },
      { day: "Day 5", text: "A day around Punakha: rice terraces, the river and, if you like, rafting on the Mo Chhu." },
      { day: "Day 6", text: "To the Phobjikha valley, the winter home of the black-necked cranes." },
      { day: "Day 7", text: "Back to Paro for departure." },
    ],
  },
  {
    id: "ten-day",
    days: 10,
    title: "Across the kingdom",
    summary: "From the west into central Bhutan: Trongsa and Bumthang, with time for a festival.",
    photo: "trongsa-dzong-valley-view",
    route: ["Paro", "Thimphu", "Punakha", "Phobjikha", "Trongsa", "Bumthang"],
    itinerary: [
      { day: "Days 1–2", text: "Paro: Rinpung Dzong, then Tiger's Nest Monastery." },
      { day: "Day 3", text: "Thimphu: Buddha Dordenma, the National Memorial Chorten and Trashi Chhoe Dzong." },
      { day: "Day 4", text: "Dochula Pass to Punakha: Punakha Dzong." },
      { day: "Day 5", text: "Punakha valley, then on to Phobjikha." },
      { day: "Day 6", text: "Phobjikha valley and its monastery." },
      { day: "Day 7", text: "To Trongsa and its great dzong along the ridge." },
      { day: "Days 8–9", text: "Bumthang: temples, valleys and, in the right season, a local festival." },
      { day: "Day 10", text: "Return west for departure from Paro." },
    ],
  },
];

export type Fact = { title: string; text: string; link?: { label: string; url: string } };

export const FACTS: Fact[] = [
  {
    title: "Visa",
    text: "Visitors need a visa before they travel (visitors from India need a permit). You apply online, or a tour operator or hotel can apply for you. Allow up to five days for processing.",
    link: SOURCES.visa,
  },
  {
    title: "Sustainable Development Fee",
    text: "Paid with your visa application. The Tourism Council of Bhutan's visa page states US$100 per adult per day, with concessionary rates for children. Fee rules change, so Tshewang confirms the amount for your dates.",
    link: SOURCES.visa,
  },
  {
    title: "Best seasons",
    text: "Bhutan is a year-round destination. Spring (March to May) is generally dry, with the countryside in bloom. Autumn (September to November) is bright and sunny and is the season of feasts and festivals. Winter (December to February) is crisp and clear; summer (June to August) is green, with rain.",
    link: SOURCES.faqs,
  },
  {
    title: "Getting to Bhutan",
    text: "Drukair and Bhutan Airlines fly into Paro from cities including Bangkok, Delhi, Kolkata, Kathmandu, Dhaka and Singapore. Check current schedules with the airlines.",
    link: SOURCES.faqs,
  },
];

export type Faq = { q: string; a: string; links?: { label: string; url: string }[] };

export const FAQS: Faq[] = [
  {
    q: "Do I need a visa to visit Bhutan?",
    a: "Yes. All visitors need a visa before travelling, except visitors from India, who need a permit; Bangladesh and the Maldives have their own steps. You apply online with a copy of your passport, a recent passport photo, your arrival and departure dates and payment details, or a tour operator or hotel can apply for you. A correct application can take up to five days to process, and a visa allows a stay of up to 90 days. There is a one-off, non-refundable US$40 application fee.",
    links: [SOURCES.visa, SOURCES.faqs],
  },
  {
    q: "What is the Sustainable Development Fee?",
    a: "It is a daily fee paid as part of the visa application. The Tourism Council of Bhutan's visa page states US$100 per day for each adult, with concessionary rates for children. The Department of Tourism sets the fee rules, which have changed over time. We could not open its fee page on 24 December 2026 to cross-check, so Tshewang will confirm the current amount for your dates.",
    links: [SOURCES.visa, SOURCES.dot],
  },
  {
    q: "When is the best time to visit?",
    a: "Bhutan is a year-round destination with four seasons. Spring (March to May) is generally dry, with the countryside in bloom. Summer (June to August) is green, with rain. Autumn (September to November) follows the rains with bright, sunny days and is the season of feasts and festivals. Winter (December to February) is crisp, clear and sunny, with frost and snow at height. The best time depends on what you want to see: tell Tshewang and he will suggest dates.",
    links: [SOURCES.faqs, SOURCES.seasons],
  },
  {
    q: "How do I get to Bhutan?",
    a: "Most visitors fly. The official FAQs list two international airports, Paro and Gelephu, with flights by Drukair and Bhutan Airlines from cities including Bangkok, Delhi, Kolkata, Bagdogra, Bodhgaya, Dhaka, Kathmandu, Guwahati, Dubai and Singapore. Routes and schedules change, so check with the airlines before you book.",
    links: [SOURCES.faqs],
  },
  {
    q: "Do I have to book through a tour operator?",
    a: "The Tourism Council of Bhutan says no: since September 2022 visitors can book every part of a journey independently, though it recommends accredited tour operators for their knowledge and service. Travel insurance is no longer mandatory (since 23 April 2024) but is strongly recommended.",
    links: [SOURCES.faqs],
  },
  {
    q: "How does booking with Tshewang work?",
    a: "Send an inquiry with your dates, group size and interests, using the form on this page, email or WhatsApp. Tshewang replies personally and shapes the journey around what you tell him; the sample journeys are only a starting point. For the details of arrangements, payment and what is included, ask him directly on WhatsApp at +975 17607848.",
  },
];
