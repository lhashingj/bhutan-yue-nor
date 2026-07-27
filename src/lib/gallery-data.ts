export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  category: string;
};

export const GALLERY_CATEGORIES = [
  "Dzongs & Architecture",
  "Sacred Sites & Monasteries",
  "Landscapes & Wildlife",
  "Rivers & Adventure",
  "Culture & Guided Journeys",
] as const;

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Dzongs & Architecture
  {
    src: "/images/dzong-courtyard-balcony-1.jpg",
    alt: "Traditional carved wooden balconies inside a Bhutanese dzong courtyard",
    caption: "Hand-carved balconies and window frames inside a dzong's inner courtyard.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/dzong-courtyard-balcony-2.jpg",
    alt: "Sunlit dzong courtyard showcasing intricate Bhutanese woodwork",
    caption: "Sunlight catches the layered woodwork of a dzong's courtyard galleries.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/dzong-courtyard-lookup-1.jpg",
    alt: "Looking up at the tiered rooftops within a dzong's inner courtyard",
    caption: "Looking straight up at the tiered rooftops that frame a dzong's courtyard sky.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/dzong-courtyard-lookup-2.jpg",
    alt: "Ornate galleries and golden finials inside a dzong courtyard",
    caption: "Golden finials and painted galleries rise above a quiet monastic courtyard.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/dzong-night-illuminated-2.jpg",
    alt: "A dzong illuminated at night against a dark sky",
    caption: "A fortress-monastery glows under floodlight once the valley falls dark.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/paro-dzong-distant-view.jpg",
    alt: "Rinpung Dzong seen above Paro town and its rice fields",
    caption: "Rinpung Dzong crowns the ridge above Paro's rooftops and rice fields.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/paro-rinpung-dzong-river.jpg",
    alt: "Rinpung Dzong rising above the Pa Chhu river",
    caption: "Paro's Rinpung Dzong rises above the fast-flowing Pa Chhu river.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/paro-rinpung-dzong-riverside.jpg",
    alt: "A riverside view of Paro's Rinpung Dzong",
    caption: "A closer riverside angle on Paro's iconic Rinpung Dzong.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/punakha-dzong-cantilever-bridge.jpg",
    alt: "Punakha Dzong with its traditional wooden cantilever bridge",
    caption: "Punakha Dzong's traditional cantilever bridge, rebuilt in centuries-old style.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/punakha-dzong-from-raft.jpg",
    alt: "Punakha Dzong seen from the river during a rafting trip",
    caption: "Punakha Dzong from water level, framed between two rivers.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/punakha-dzong-night-illuminated.jpg",
    alt: "Punakha Dzong lit up against the night sky",
    caption: "Punakha Dzong lit against the night sky above the Mo Chhu.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/punakha-dzong-riverside-dusk.jpg",
    alt: "Punakha Dzong at dusk framed by blooming jacaranda trees",
    caption: "Punakha Dzong at dusk, framed by blooming jacaranda trees along the riverbank.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/punakha-dzong-valley-aerial.jpg",
    alt: "An elevated view of Punakha Dzong amid the valley's rice fields",
    caption: "An elevated view of Punakha Dzong set among terraced valley rice fields.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/roses-trashichho-dzong.jpg",
    alt: "Garden roses in bloom in front of Trashi Chhoe Dzong, Thimphu",
    caption: "Garden roses bloom before Trashi Chhoe Dzong, Bhutan's seat of government.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/trongsa-dzong-valley-view.jpg",
    alt: "A dzong stretched along a ridge above a terraced valley",
    caption: "A dzong's long facade stretches along a ridge above terraced farmland.",
    category: "Dzongs & Architecture",
  },
  {
    src: "/images/watchtower-valley-view.jpg",
    alt: "Ta Dzong, Paro's historic watchtower and national museum, above the valley",
    caption: "Ta Dzong, Paro's round watchtower and national museum, overlooking the valley.",
    category: "Dzongs & Architecture",
  },

  // Sacred Sites & Monasteries
  {
    src: "/images/buddha-dordenma-statue-thimphu.jpg",
    alt: "The Great Buddha Dordenma statue overlooking Thimphu valley",
    caption: "The Great Buddha Dordenma keeps watch over the Thimphu valley.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/dochula-108-chortens-1.jpg",
    alt: "The 108 memorial chortens (Druk Wangyal) at Dochula Pass",
    caption: "The 108 Druk Wangyal chortens crown Dochula Pass, built in honor of fallen soldiers.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/dochula-108-chortens-2.jpg",
    alt: "A closer view of the Druk Wangyal chortens amid pine forest",
    caption: "A closer look at the Druk Wangyal chortens, ringed by high-altitude pine forest.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/dochula-pass-monk-fog.jpg",
    alt: "A monk walking among the chortens as fog rolls over Dochula Pass",
    caption: "Fog rolls through Dochula Pass as a lone figure walks among the chortens.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/druk-wangyal-lhakhang-dochula.jpg",
    alt: "Druk Wangyal Lhakhang, the golden-roofed temple at Dochula Pass",
    caption: "Druk Wangyal Lhakhang, the gilded temple that gives Dochula Pass its name.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/hillside-lhakhang-prayer-flags.jpg",
    alt: "A small hillside lhakhang framed by fluttering prayer flags",
    caption: "A small hillside lhakhang, reached along a ridge strung with prayer flags.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/khamsum-yulley-namgyal-chorten.jpg",
    alt: "Khamsum Yulley Namgyal Chorten, a five-story temple above the Mo Chhu valley",
    caption: "Khamsum Yulley Namgyal Chorten, a five-storey temple above the Mo Chhu valley.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/lhakhang-golden-roof-detail.jpg",
    alt: "Detail of a temple's gilded roof ornamentation",
    caption: "A closer detail of a temple's gilded roof ornaments and finials.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/lhakhang-temple-forest-hill.jpg",
    alt: "A forested hilltop temple reached by a long stone stairway",
    caption: "A forested hilltop temple, reached by a long stone stairway lined with pines.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/national-memorial-chorten-thimphu.jpg",
    alt: "The National Memorial Chorten in Thimphu, a hub of daily prayer",
    caption: "Thimphu's National Memorial Chorten, where locals circle in prayer each morning.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/tigers-nest-monastery-close.jpg",
    alt: "A closer view of Paro Taktsang, the Tiger's Nest Monastery",
    caption: "Paro Taktsang, the Tiger's Nest Monastery, seen up close against the cliff face.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/tigers-nest-monastery-fog-1.jpg",
    alt: "Taktsang Monastery clinging to its cliffside amid morning fog",
    caption: "Taktsang Monastery clings to its cliffside as morning fog drifts through the valley.",
    category: "Sacred Sites & Monasteries",
  },
  {
    src: "/images/tigers-nest-monastery-fog-2.jpg",
    alt: "Mist rolling past the sacred cliffs of Tiger's Nest",
    caption: "Mist rolls past the sacred cliffs surrounding Tiger's Nest.",
    category: "Sacred Sites & Monasteries",
  },

  // Landscapes & Wildlife
  {
    src: "/images/barking-deer-wildlife.jpg",
    alt: "A barking deer grazing in Bhutan's protected forestland",
    caption: "A barking deer grazes quietly in Bhutan's protected forestland.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/himalayan-peak-clouds.jpg",
    alt: "A snow-capped Himalayan peak rising above the clouds",
    caption: "A snow-capped Himalayan summit breaks through a sea of cloud.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/himalayan-snow-peak-closeup.jpg",
    alt: "A close-up view of a jagged, glacier-streaked Himalayan summit",
    caption: "A close-up of a jagged, glacier-streaked summit along Bhutan's northern border.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/himalayan-snow-peak-view.jpg",
    alt: "The eastern Himalayas seen from a Bhutanese mountain pass",
    caption: "The eastern Himalayan range, seen from one of Bhutan's high mountain passes.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/panorama-dochula-pass-1.jpg",
    alt: "A wide panorama of the Dochula Pass chorten grounds",
    caption: "A wide panorama over the chorten grounds at Dochula Pass.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/panorama-dochula-pass-2.jpg",
    alt: "A 360-degree view over the pine ridgelines at Dochula Pass",
    caption: "Pine-covered ridgelines roll into the distance from Dochula Pass.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/paro-airport-valley-view.jpg",
    alt: "Paro valley and its small international airport amid the mountains",
    caption: "Paro valley and its small mountain-ringed international airport.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/paro-town-street-view.jpg",
    alt: "A street scene in Paro town framed by traditional shopfronts",
    caption: "A street scene in Paro town, lined with traditionally painted shopfronts.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/paro-village-rice-fields.jpg",
    alt: "Golden rice terraces in a Paro valley farming village",
    caption: "Golden rice terraces ripen beside a farming village in the Paro valley.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/prayer-flags-mountain-ridge.jpg",
    alt: "Prayer flags strung along a high mountain ridge",
    caption: "Prayer flags strung along a high mountain ridge, set fluttering by the wind.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/prayer-flags-thimphu-valley-dusk.jpg",
    alt: "Prayer flags overlooking the Thimphu valley at dusk",
    caption: "Prayer flags frame a dusk view over the Thimphu valley below.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/punakha-valley-farmland-view.jpg",
    alt: "Terraced rice fields and farmhouses in the Punakha valley",
    caption: "Terraced rice fields and traditional farmhouses across the Punakha valley.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/punakha-valley-village-river.jpg",
    alt: "A riverside village amid the rice fields of Punakha",
    caption: "A riverside village sits amid the rice fields that line the Punakha valley.",
    category: "Landscapes & Wildlife",
  },
  {
    src: "/images/takin-national-animal-bhutan.jpg",
    alt: "Takins, Bhutan's national animal, grazing in their forest reserve",
    caption: "Takins, Bhutan's unusual national animal, grazing at their forest reserve.",
    category: "Landscapes & Wildlife",
  },

  // Rivers & Adventure
  {
    src: "/images/guide-traditional-gho-suspension-bridge.jpg",
    alt: "A guide in traditional gho crossing a suspension bridge over the Mo Chhu",
    caption: "A guide in traditional gho crosses a suspension bridge over the Mo Chhu.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/mo-chhu-river-view.jpg",
    alt: "The turquoise waters of the Mo Chhu river near Punakha",
    caption: "The turquoise waters of the Mo Chhu river, calm below Punakha.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/mo-chhu-riverbank-view.jpg",
    alt: "A quiet bend of the Mo Chhu river and its pebbled banks",
    caption: "A quiet bend of the Mo Chhu, its pebbled banks catching the afternoon light.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/punakha-suspension-bridge-view.jpg",
    alt: "The long suspension bridge spanning the river near Punakha Dzong",
    caption: "The long suspension bridge that spans the river near Punakha Dzong.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/rafting-group-mountain-view.jpg",
    alt: "A rafting group pauses on the Mo Chhu with mountains behind",
    caption: "A rafting group pauses mid-river, mountains rising behind them.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/rafting-group-paddles-up.jpg",
    alt: "Rafters raise their paddles on a calm stretch of river",
    caption: "Paddles up on a calm stretch of river during a guided rafting trip.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/rafting-group-selfie-guide.jpg",
    alt: "A guide and guests share a smile mid-rafting trip",
    caption: "A guide and guests share a smile in the middle of a river adventure.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/river-rafting-group-prayer-flag-bridge.jpg",
    alt: "Rafters pass beneath a prayer-flag-strung bridge on the Mo Chhu",
    caption: "Rafters drift beneath a bridge strung with colourful prayer flags.",
    category: "Rivers & Adventure",
  },
  {
    src: "/images/river-rafting-guide-group.jpg",
    alt: "A guiding team ready for a river rafting excursion",
    caption: "A guiding team geared up and ready for a Mo Chhu rafting excursion.",
    category: "Rivers & Adventure",
  },

  // Culture & Guided Journeys
  {
    src: "/images/bhutanese-tsechu-festival.jpg",
    alt: "Masked cham dancers and villagers at a traditional Bhutanese tsechu festival",
    caption: "Masked cham dancers perform for villagers at a traditional tsechu festival.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/tour-group-memorial-tower.jpg",
    alt: "Visitors gathered at a memorial tower during a guided tour",
    caption: "Visitors gather at a memorial tower during one of Tshewang's guided tours.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/traveler-portrait-dzong-gate.jpg",
    alt: "A guest pausing at a dzong's painted entrance gate",
    caption: "A guest pauses at the painted entrance gate of a Bhutanese dzong.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/traveler-portrait-punakha-dzong.jpg",
    alt: "A guest visiting Punakha Dzong during a guided tour",
    caption: "A guest visits Punakha Dzong as part of a guided cultural tour.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/traveler-portrait-trashichho-dzong-1.jpg",
    alt: "A guest at Trashi Chhoe Dzong in Thimphu",
    caption: "A guest at Trashi Chhoe Dzong, Bhutan's seat of civil and religious authority.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/traveler-portrait-trashichho-dzong-2.jpg",
    alt: "A guest exploring the courtyard of Trashi Chhoe Dzong",
    caption: "A guest exploring the sunlit courtyard of Trashi Chhoe Dzong.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/travelers-paro-dzong-hillside.jpg",
    alt: "Guests pausing on a hillside overlooking Paro Dzong",
    caption: "Guests pause on a hillside trail overlooking Paro Dzong below.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/travelers-punakha-dzong-courtyard.jpg",
    alt: "Guests inside the historic courtyard of Punakha Dzong",
    caption: "Guests take in the historic courtyard architecture of Punakha Dzong.",
    category: "Culture & Guided Journeys",
  },
  {
    src: "/images/travelers-punakha-dzong-scarves.jpg",
    alt: "Guests receiving ceremonial scarves at Punakha Dzong",
    caption: "Guests receive ceremonial scarves during a visit to Punakha Dzong.",
    category: "Culture & Guided Journeys",
  },
];
