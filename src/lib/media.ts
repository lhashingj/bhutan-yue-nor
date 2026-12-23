export type MotionVideo = {
  slug: string;
  caption: string;
  shape: "wide" | "tall";
};

/** Silent clips in /public/videos, each with a matching -poster.jpg. */
export const MOTION_VIDEOS: MotionVideo[] = [
  { slug: "festival-masked-dance", caption: "Dancers in a packed festival courtyard", shape: "wide" },
  { slug: "festival-yellow-skirts-dzong", caption: "Dancers in yellow skirts beside a dzong", shape: "tall" },
  { slug: "rice-fields-clouds", caption: "Rice fields under moving clouds", shape: "tall" },
  { slug: "dzong-red-lights-dusk", caption: "A dzong with red-lit windows at dusk", shape: "wide" },
  { slug: "monkey-family-sunlight", caption: "A monkey family in the sun", shape: "tall" },
  { slug: "hornbill-on-branch", caption: "Hornbills in the mist", shape: "tall" },
  { slug: "highland-valley", caption: "A wide highland valley", shape: "tall" },
  { slug: "guests-rafting-blue-raft", caption: "Guests in a blue raft waving their arms", shape: "wide" },
];

export const videoSrc = (slug: string) => `/videos/${slug}.mp4`;
export const posterSrc = (slug: string) => `/videos/${slug}-poster.jpg`;
