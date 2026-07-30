export type FestivalCategory =
  | "Paro"
  | "Thimphu"
  | "Punakha"
  | "Bumthang"
  | "Phobjikha"
  | "East Bhutan"
  | "Public Holiday";

export type FestivalEvent = {
  id: string;
  title: string;
  /** ISO date, ex: 2026-07-18 */
  startDate: string;
  /** ISO date, inclusive. Equal to startDate for single-day events. */
  endDate: string;
  dateLabel: string;
  category: FestivalCategory;
  type: "festival" | "holiday";
  description: string;
};

export const FESTIVAL_CATEGORIES: FestivalCategory[] = [
  "Paro",
  "Thimphu",
  "Punakha",
  "Bumthang",
  "Phobjikha",
  "East Bhutan",
  "Public Holiday",
];

export const FESTIVAL_EVENTS: FestivalEvent[] = [
  {
    id: "first-sermon-2026",
    title: "First Sermon of Lord Buddha",
    startDate: "2026-07-18",
    endDate: "2026-07-18",
    dateLabel: "18 July 2026",
    category: "Public Holiday",
    type: "holiday",
    description:
      "A national holiday marking Buddha's first teaching. A quiet, contemplative day at monasteries across the country.",
  },
  {
    id: "blessed-rainy-day-2026",
    title: "Blessed Rainy Day",
    startDate: "2026-09-22",
    endDate: "2026-09-22",
    dateLabel: "22 September 2026",
    category: "Public Holiday",
    type: "holiday",
    description:
      "Marks the end of the monsoon. Families traditionally bathe in rivers and streams for purification and good health.",
  },
  {
    id: "thimphu-tshechu-2026",
    title: "Thimphu Tshechu",
    startDate: "2026-09-27",
    endDate: "2026-09-29",
    dateLabel: "27–29 September 2026",
    category: "Thimphu",
    type: "festival",
    description:
      "Bhutan's largest and most attended tshechu, held in the courtyard of Trashi Chhoe Dzong with masked cham dances honoring Guru Rinpoche.",
  },
  {
    id: "dassain-2026",
    title: "Dassain (Dasain)",
    startDate: "2026-10-21",
    endDate: "2026-10-21",
    dateLabel: "21 October 2026",
    category: "Public Holiday",
    type: "holiday",
    description:
      "A Hindu festival widely observed in southern Bhutan, celebrating the triumph of good over evil with family gatherings.",
  },
  {
    id: "coronation-day-2026",
    title: "Coronation Day",
    startDate: "2026-11-01",
    endDate: "2026-11-01",
    dateLabel: "1 November 2026",
    category: "Public Holiday",
    type: "holiday",
    description:
      "Commemorates the coronation of His Majesty the King, celebrated nationwide with cultural programs.",
  },
  {
    id: "jambay-lhakhang-drup-2026",
    title: "Jambay Lhakhang Drup",
    startDate: "2026-11-08",
    endDate: "2026-11-12",
    dateLabel: "8–12 November 2026",
    category: "Bumthang",
    type: "festival",
    description:
      "One of Bhutan's most sacred festivals, held at one of the country's oldest temples, famous for its midnight naked-dance fire ritual (Mewang and Tercham).",
  },
  {
    id: "black-necked-crane-2026",
    title: "Black-Necked Crane Festival",
    startDate: "2026-11-11",
    endDate: "2026-11-11",
    dateLabel: "11 November 2026",
    category: "Phobjikha",
    type: "festival",
    description:
      "Held in the courtyard of Gangtey Monastery overlooking the Phobjikha valley, celebrating the arrival of the rare black-necked cranes with masked dances and folk songs performed by local schoolchildren and villagers.",
  },
  {
    id: "national-day-2026",
    title: "National Day",
    startDate: "2026-12-17",
    endDate: "2026-12-17",
    dateLabel: "17 December 2026",
    category: "Public Holiday",
    type: "holiday",
    description:
      "Gyalyong Duchen — Bhutan's National Day, marking the 1907 establishment of the hereditary monarchy, celebrated with parades and archery matches.",
  },
  {
    id: "punakha-drubchen-tshechu-2027",
    title: "Punakha Drubchen & Tshechu",
    startDate: "2027-02-16",
    endDate: "2027-02-18",
    dateLabel: "16–18 February 2027",
    category: "Punakha",
    type: "festival",
    description:
      "Re-enacts a 17th-century battle victory with costumed warriors, followed by traditional mask dances at Punakha Dzong, Bhutan's most photogenic fortress.",
  },
  {
    id: "paro-tshechu-2027",
    title: "Paro Tshechu",
    startDate: "2027-03-18",
    endDate: "2027-03-22",
    dateLabel: "18–22 March 2027",
    category: "Paro",
    type: "festival",
    description:
      "One of the most popular tshechus, culminating in the pre-dawn unveiling of a giant sacred thangka (thongdrel) at Rinpung Dzong.",
  },
  {
    id: "nimalung-kurjey-2027",
    title: "Nimalung & Kurjey Tshechu",
    startDate: "2027-06-12",
    endDate: "2027-06-14",
    dateLabel: "12–14 June 2027",
    category: "Bumthang",
    type: "festival",
    description:
      "Twin festivals held days apart in the sacred Bumthang valley, at Nimalung Monastery and the historic Kurjey Lhakhang.",
  },
];
