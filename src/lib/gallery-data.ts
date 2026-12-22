export type GalleryCategorySlug = "dzongs" | "festivals" | "wildlife" | "rivers";

export type GalleryCategory = {
  slug: GalleryCategorySlug;
  label: string;
  blurb: string;
};

export type GalleryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: GalleryCategorySlug;
};

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  {
    slug: "dzongs",
    label: "Dzongs & Temples",
    blurb: "Fortress-monasteries, chortens and temples built into cliffs.",
  },
  {
    slug: "festivals",
    label: "Festivals & People",
    blurb: "Tsechu crowds, prayer flags and the guests who travel with Tshewang.",
  },
  {
    slug: "wildlife",
    label: "Wildlife & Nature",
    blurb: "Big cats, langurs, hornbills, takin and the high Himalaya.",
  },
  {
    slug: "rivers",
    label: "Rivers & Villages",
    blurb: "Rafting, suspension bridges, rice terraces and farm villages.",
  },
];

export const isGalleryCategory = (value: unknown): value is GalleryCategorySlug =>
  typeof value === "string" && GALLERY_CATEGORIES.some((c) => c.slug === value);

export const categoryLabel = (slug: GalleryCategorySlug) =>
  GALLERY_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug;

/** Layout hint for grids: tall photos span two rows, panoramas span two columns. */
export const photoShape = (p: Pick<GalleryPhoto, "width" | "height">) => {
  const ratio = p.width / p.height;
  if (ratio >= 1.9) return "wide" as const;
  if (ratio < 0.9) return "tall" as const;
  return "landscape" as const;
};

const photo = (
  file: string,
  width: number,
  height: number,
  category: GalleryCategorySlug,
  alt: string,
  caption: string
): GalleryPhoto => ({ src: `/images/${file}.jpg`, width, height, category, alt, caption });

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Dzongs & Temples
  photo(
    "tigers-nest-monastery-cliff", 2560, 1920, "dzongs",
    "Tiger's Nest Monastery built into a sheer cliff above a forested valley",
    "Tiger's Nest Monastery (Paro Taktsang), built into a sheer cliff high above the forest."
  ),
  photo(
    "tigers-nest-monastery-fog-2", 2560, 1920, "dzongs",
    "Mist rolling past the cliffs of Tiger's Nest",
    "Mist rolls past the cliffs that hold Tiger's Nest."
  ),
  photo(
    "cliffside-temple", 1080, 810, "dzongs",
    "A temple with painted wooden windows built into a mossy cliff",
    "A temple built into a mossy cliff face, its painted wooden windows looking out from the rock."
  ),
  photo(
    "misty-dzong-winding-road", 810, 1080, "dzongs",
    "A whitewashed dzong above a winding road on a misty day",
    "A dzong stands over a winding mountain road on a misty day, a lone walker on the bend."
  ),
  photo(
    "red-roofed-dzong-river-valley", 1080, 810, "dzongs",
    "A red-roofed dzong above a deep, forested river valley",
    "The red roofs of a dzong above a deep river valley, with terraced fields on the far slope."
  ),
  photo(
    "dzong-courtyard-orange-gallery", 1080, 810, "dzongs",
    "A man in a gho crossing a dzong courtyard beneath a carved gallery",
    "A man in a gho crosses a flagstone courtyard beneath a carved, painted gallery."
  ),
  photo(
    "riverside-dzong-mountains", 2560, 1920, "dzongs",
    "A large riverside dzong beneath forested mountains",
    "A great dzong rises from the riverbank beneath forested hills."
  ),
  photo(
    "punakha-dzong-riverside-dusk", 2560, 1920, "dzongs",
    "Punakha Dzong beside the river, with purple jacaranda in bloom",
    "Punakha Dzong on an overcast evening, purple jacaranda in bloom along the riverbank."
  ),
  photo(
    "punakha-dzong-valley-aerial", 2560, 1920, "dzongs",
    "An elevated view of Punakha Dzong amid the valley's fields",
    "An elevated view of Punakha Dzong set among the valley's fields."
  ),
  photo(
    "dzong-covered-bridge-river", 2560, 1920, "dzongs",
    "A dzong and its covered wooden bridge over a river",
    "A dzong and its covered wooden bridge, spanning a fast green river."
  ),
  photo(
    "dzong-complex-rice-fields", 2210, 2560, "dzongs",
    "A large dzong complex beside green rice fields below a forested mountain",
    "A large dzong complex sits beside green rice fields at the foot of a forested mountain."
  ),
  photo(
    "dzong-courtyard-balcony-2", 2560, 1920, "dzongs",
    "Sunlit dzong courtyard with layered wooden galleries",
    "Sunlight catches the layered woodwork of a dzong's courtyard galleries."
  ),
  photo(
    "dzong-courtyard-wooden-stairs", 2560, 1920, "dzongs",
    "A whitewashed dzong courtyard with carved balconies and wooden stairs",
    "Carved balconies and steep wooden stairs around a whitewashed dzong courtyard."
  ),
  photo(
    "dzong-courtyard-lookup-1", 2560, 1920, "dzongs",
    "Looking up at the tiered rooftops within a dzong's inner courtyard",
    "Looking straight up at the tiered rooftops that frame a dzong's courtyard sky."
  ),
  photo(
    "dzong-courtyard-lookup-2", 1920, 2560, "dzongs",
    "Ornate galleries and a golden roof inside a dzong courtyard",
    "A golden roof rises above the painted galleries of a quiet courtyard."
  ),
  photo(
    "dzong-night-illuminated-2", 1080, 810, "dzongs",
    "A dzong illuminated at night against a dark sky",
    "A dzong glows under floodlight once the valley falls dark."
  ),
  photo(
    "paro-rinpung-dzong-river", 1920, 2560, "dzongs",
    "Rinpung Dzong rising above the Pa Chhu river",
    "Paro's Rinpung Dzong rises above the fast-flowing Pa Chhu river."
  ),
  photo(
    "paro-rinpung-dzong-riverside", 810, 1080, "dzongs",
    "A riverside view of Paro's Rinpung Dzong",
    "A closer riverside angle on Paro's Rinpung Dzong."
  ),
  photo(
    "paro-dzong-distant-view", 607, 1080, "dzongs",
    "A dzong on a far hillside above a valley of fields and houses",
    "A dzong on the far hillside above a valley of fields and houses."
  ),
  photo(
    "red-roofed-dzong-hillside", 1920, 2560, "dzongs",
    "A red-roofed dzong on a wooded hillside, seen from below",
    "A red-roofed dzong seen from below, above a band of riverside trees."
  ),
  photo(
    "trongsa-dzong-valley-view", 2560, 2478, "dzongs",
    "A dzong stretched along a ridge above a terraced valley",
    "A dzong's long facade stretches along a ridge above terraced farmland."
  ),
  photo(
    "roses-trashichho-dzong", 810, 1080, "dzongs",
    "Garden roses in bloom in front of Trashi Chhoe Dzong, Thimphu",
    "Garden roses bloom before Trashi Chhoe Dzong in Thimphu."
  ),
  photo(
    "round-watchtower-bare-tree", 2560, 1920, "dzongs",
    "A round whitewashed watchtower beside a bare tree, above a valley",
    "A round, whitewashed watchtower beside a bare tree, high above the valley."
  ),
  photo(
    "khamsum-yulley-namgyal-chorten", 1920, 2560, "dzongs",
    "Khamsum Yulley Namgyal Chorten by day, a tiered temple with gilded roofs",
    "Khamsum Yulley Namgyal Chorten by day, its gilded tiers rising above a lawn and stone path."
  ),
  photo(
    "tiered-temple-gilded-roofs", 810, 1080, "dzongs",
    "A tiered temple with gilded roofs below a forested hillside",
    "A tiered temple with gilded roofs, set against a forested hillside."
  ),
  photo(
    "lhakhang-temple-forest-hill", 1080, 810, "dzongs",
    "A forested hilltop temple reached by a long stone stairway",
    "A forested hilltop temple, reached by a long stone stairway lined with pines."
  ),
  photo(
    "hillside-temple-prayer-flags", 1920, 2560, "dzongs",
    "A small hillside temple with prayer flags below rocky peaks",
    "A small hillside temple with prayer flags, tucked below rocky peaks."
  ),
  photo(
    "guru-rinpoche-statue", 810, 1080, "dzongs",
    "A giant seated statue of Guru Rinpoche above a richly painted shrine",
    "A giant statue of Guru Rinpoche, seated above a shrine painted with snow lions."
  ),
  photo(
    "buddha-dordenma-statue-thimphu", 810, 1080, "dzongs",
    "The Buddha Dordenma statue overlooking Thimphu valley",
    "The Great Buddha Dordenma keeps watch over the Thimphu valley."
  ),
  photo(
    "national-memorial-chorten-thimphu", 1920, 2560, "dzongs",
    "The National Memorial Chorten in Thimphu",
    "Thimphu's National Memorial Chorten, where locals circle in prayer each morning."
  ),
  photo(
    "white-chorten-in-mist", 1080, 810, "dzongs",
    "A large white chorten with painted eyes beside a river, in mist",
    "A great white chorten, its spire painted with watchful eyes, beside a river as mist settles on the forest."
  ),
  photo(
    "chorten-at-night", 810, 1080, "dzongs",
    "A white chorten lit up at night above a flagstone courtyard",
    "A chorten glows after dark, a row of prayer wheels lit gold along its wall."
  ),
  photo(
    "dochula-108-chortens-1", 1080, 810, "dzongs",
    "The 108 memorial chortens (Druk Wangyal) at Dochula Pass",
    "The 108 Druk Wangyal chortens crown Dochula Pass."
  ),
  photo(
    "dochula-108-chortens-2", 810, 1080, "dzongs",
    "The Druk Wangyal chortens beneath tall pines and a cloudy sky",
    "The Druk Wangyal chortens beneath tall pines and a heavy sky."
  ),
  photo(
    "dochula-pass-monk-fog", 2560, 1920, "dzongs",
    "A lone figure walking among the chortens as fog rolls over Dochula Pass",
    "Fog rolls through Dochula Pass as a lone figure walks among the chortens."
  ),
  photo(
    "druk-wangyal-lhakhang-dochula", 810, 1080, "dzongs",
    "Druk Wangyal Lhakhang on the hill above the chortens at Dochula Pass",
    "Druk Wangyal Lhakhang on its hill above the chortens of Dochula Pass."
  ),

  // Festivals & People
  photo(
    "guests-red-robes-in-snow", 810, 1080, "festivals",
    "Three travellers in red traditional robes smiling under umbrellas as snow falls",
    "Three travellers in red traditional robes, all smiles as snow begins to fall."
  ),
  photo(
    "bhutanese-tsechu-festival", 810, 1080, "festivals",
    "Families in traditional dress crowding a temple courtyard at a tsechu festival",
    "Families in their finest dress crowd a temple courtyard at a tsechu festival."
  ),
  photo(
    "prayer-flags-mountain-ridge", 810, 1080, "festivals",
    "White prayer flags raised on a mountain ridge under a blue sky",
    "White prayer flags raised on a high ridge, set moving by the wind."
  ),
  photo(
    "prayer-flags-valley-town", 1080, 810, "festivals",
    "Colourful prayer flags strung above a valley town on a clear day",
    "Colourful prayer flags strung above a valley town on a clear day."
  ),
  photo(
    "paro-town-street-view", 810, 1080, "festivals",
    "A street in Paro town lined with traditionally painted shopfronts",
    "A street scene in Paro town, lined with traditionally painted shopfronts."
  ),
  photo(
    "guests-at-buddha-dordenma", 810, 1080, "festivals",
    "Five guests in sun hats at the foot of the Buddha Dordenma statue",
    "Five guests at the foot of the Buddha Dordenma statue, under a clear blue sky."
  ),
  photo(
    "guest-group-at-tower", 1080, 810, "festivals",
    "A large tour group in front of a tall painted tower",
    "A large tour group gathers before a tall painted tower on a sunny day."
  ),
  photo(
    "tour-group-memorial-tower", 2560, 1920, "festivals",
    "Visitors gathered at a tall tower during a guided tour",
    "Visitors gather at a tall tower during one of Tshewang's guided tours."
  ),
  photo(
    "travelers-punakha-dzong-scarves", 1920, 2560, "festivals",
    "Four guests wearing white ceremonial scarves at Punakha Dzong",
    "Guests wear white ceremonial scarves for a visit to Punakha Dzong."
  ),
  photo(
    "travelers-punakha-dzong-courtyard", 1920, 2560, "festivals",
    "Two guests inside the courtyard of Punakha Dzong",
    "Two guests take in the courtyard architecture of Punakha Dzong."
  ),
  photo(
    "travelers-paro-dzong-hillside", 1080, 810, "festivals",
    "Two guests on a hillside path below a dzong",
    "Two guests pause by a stone wall on the hillside path below a dzong."
  ),
  photo(
    "traveler-portrait-dzong-gate", 810, 1080, "festivals",
    "A guest at a dzong's painted entrance gate",
    "A guest pauses at the painted entrance gate of a dzong."
  ),
  photo(
    "traveler-portrait-punakha-dzong", 810, 1080, "festivals",
    "A guest standing in the courtyard of Punakha Dzong",
    "A guest in the courtyard of Punakha Dzong during a guided visit."
  ),
  photo(
    "traveler-portrait-trashichho-dzong-1", 810, 1080, "festivals",
    "A guest on the walkway outside Trashi Chhoe Dzong in Thimphu",
    "A guest on the walkway outside Trashi Chhoe Dzong in Thimphu."
  ),
  photo(
    "traveler-portrait-trashichho-dzong-2", 1080, 810, "festivals",
    "A guest in the flagstone courtyard of Trashi Chhoe Dzong",
    "A guest in the wide flagstone courtyard of Trashi Chhoe Dzong."
  ),

  // Wildlife & Nature
  photo(
    "snow-peak-above-clouds", 810, 1080, "wildlife",
    "A snow-covered Himalayan peak above layers of cloud and forested ridges",
    "A snow-covered Himalayan peak rises above drifting cloud and dark forested ridges."
  ),
  photo(
    "tiger-crossing-track", 1080, 867, "wildlife",
    "A tiger stepping off a sandy forest track into the undergrowth",
    "A tiger steps off a sandy forest track and into the undergrowth."
  ),
  photo(
    "black-leopard-by-tree", 802, 1080, "wildlife",
    "A young black leopard standing against a tree trunk in green undergrowth",
    "A young black leopard pauses against a tree trunk, eyes on the camera."
  ),
  photo(
    "golden-langur-on-rocks", 810, 1080, "wildlife",
    "A golden langur sitting among sunlit rocks",
    "A golden langur rests among sunlit rocks, its pale gold coat glowing."
  ),
  photo(
    "langur-family-with-babies", 1005, 690, "wildlife",
    "Two langurs on a boulder, each holding a baby",
    "Two langurs on a boulder, each cradling a baby against its chest."
  ),
  photo(
    "hornbill-in-tree", 810, 1080, "wildlife",
    "A hornbill perched high in a leafy treetop",
    "A hornbill perched high in a leafy treetop."
  ),
  photo(
    "takin-national-animal-bhutan", 810, 1080, "wildlife",
    "Two takins, Bhutan's national animal, grazing beside a tree",
    "Takins, Bhutan's national animal, grazing at their forest reserve."
  ),
  photo(
    "barking-deer-wildlife", 810, 1080, "wildlife",
    "A barking deer grazing on a green slope",
    "A barking deer grazes quietly on a green slope."
  ),
  photo(
    "tree-in-blossom", 810, 1080, "wildlife",
    "A tree in pink and white blossom on a grassy slope, mist behind",
    "A tree in full pink-and-white blossom, mist hanging over the hills behind."
  ),
  photo(
    "himalayan-peak-clouds", 1080, 810, "wildlife",
    "A snow-capped Himalayan peak rising above the clouds",
    "A snow-capped Himalayan summit breaks through a sea of cloud."
  ),
  photo(
    "himalayan-snow-peak-closeup", 1080, 810, "wildlife",
    "A jagged, snow-streaked Himalayan summit against a blue sky",
    "A close-up of a jagged, snow-streaked Himalayan summit."
  ),
  photo(
    "himalayan-snow-peak-view", 1080, 810, "wildlife",
    "Snow-covered Himalayan peaks seen from a mountain pass",
    "Snow-covered Himalayan peaks, seen from one of Bhutan's high passes."
  ),
  photo(
    "panorama-dochula-pass-1", 1080, 357, "wildlife",
    "A wide panorama of pines and hillside at Dochula Pass",
    "A wide panorama over the pine-covered hillside at Dochula Pass."
  ),
  photo(
    "panorama-dochula-pass-2", 1080, 540, "wildlife",
    "A 360-degree view over the chorten grounds and ridgelines at Dochula Pass",
    "A full-circle view over the chorten grounds and ridgelines at Dochula Pass."
  ),

  // Rivers & Villages
  photo(
    "valley-rice-terraces-from-above", 1080, 810, "rivers",
    "Terraced rice fields and scattered farmhouses on a valley floor, seen from above",
    "Terraced rice fields and scattered farmhouses fill a valley floor, ringed by forest."
  ),
  photo(
    "guests-rafting-yellow-raft", 810, 1080, "rivers",
    "Guests in helmets and life jackets waving from a yellow raft",
    "Guests in helmets and life jackets wave from a yellow raft on a fast river."
  ),
  photo(
    "rafting-group-paddles-up", 607, 1080, "rivers",
    "Rafters raising their paddles in a yellow raft",
    "Paddles up in a yellow raft during a guided rafting trip."
  ),
  photo(
    "rafting-group-selfie-guide", 1080, 810, "rivers",
    "A guide and guests smiling for a selfie in a raft",
    "A guide and guests share a smile in the middle of a river trip."
  ),
  photo(
    "river-rafting-group-prayer-flag-bridge", 1920, 2560, "rivers",
    "Three rafters with paddles on a riverbank beneath a prayer-flag bridge",
    "Three rafters with paddles on the riverbank, beneath a bridge strung with prayer flags."
  ),
  photo(
    "river-rafting-guide-group", 1920, 2560, "rivers",
    "A guide and three guests in a red raft, ready for a rafting trip",
    "A guide and guests in a red raft, ready to push off."
  ),
  photo(
    "mo-chhu-river-view", 810, 1080, "rivers",
    "The bow of a yellow raft on the green Mo Chhu river",
    "The view from a yellow raft on the green waters of the Mo Chhu."
  ),
  photo(
    "mo-chhu-riverbank-view", 1080, 607, "rivers",
    "A broad stretch of the Mo Chhu river below forested hills",
    "A broad stretch of the Mo Chhu below forested hills."
  ),
  photo(
    "guide-traditional-gho-suspension-bridge", 1080, 607, "rivers",
    "Tshewang in a traditional gho crossing a long suspension bridge over a wide river",
    "Tshewang, in a traditional gho, crosses a long suspension bridge over a wide, braided river."
  ),
  photo(
    "punakha-suspension-bridge-view", 1080, 607, "rivers",
    "A river and sandbank seen from a suspension bridge near Punakha",
    "The river and its pale sandbanks, seen from a suspension bridge near Punakha."
  ),
  photo(
    "rice-terraces-farmhouse", 1080, 810, "rivers",
    "Green rice terraces and a farmhouse, with a village on the far slope",
    "Bright green rice terraces run down to a farmhouse, with a village on the slope beyond."
  ),
  photo(
    "terraced-hillside-village", 1080, 810, "rivers",
    "A village scattered across a terraced hillside below forested ridges",
    "A village scattered across a terraced hillside below forested ridges."
  ),
  photo(
    "valley-village-from-above", 810, 1080, "rivers",
    "Houses with green and red roofs among fields and pines, seen from above",
    "Houses with green and red roofs among fields and pines, seen from above."
  ),
  photo(
    "paro-village-rice-fields", 1080, 810, "rivers",
    "Golden rice terraces below a hillside village in the Paro valley",
    "Golden rice terraces ripen below a hillside village in the Paro valley."
  ),
  photo(
    "paro-airport-valley-view", 1080, 810, "rivers",
    "Paro valley and its small airport beside the river",
    "Paro valley and its small, mountain-ringed airport beside the river."
  ),
  photo(
    "punakha-valley-farmland-view", 810, 1080, "rivers",
    "Green rice fields and farmhouses in the Punakha valley",
    "Green rice fields and farmhouses across the Punakha valley."
  ),
  photo(
    "punakha-valley-village-river", 1080, 810, "rivers",
    "A village and fields beside a river bend near Punakha",
    "A village among fields beside a bend in the river near Punakha."
  ),
];
