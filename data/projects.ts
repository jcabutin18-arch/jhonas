export type MediaItem = {
  src: string;
  type: "image" | "video";
  alt: string;
  caption?: string;
};

export type Project = {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  description: string;
  cover: string;
  coverType?: "image" | "video";
  featured?: boolean;
  color: string;
  role: string[];
  media: MediaItem[];
};

// Replace these sample paths with your own exported work.
// Files belong in public/images or public/videos; paths are relative to public.
export const projects: Project[] = [
  {
    id: "al-qaysar",
    title: "A feast for the eyes",
    client: "Al Qaysar",
    category: "Campaign & Content",
    year: "2026",
    description: "Food-led campaign visuals, catering collateral and short-form social content built to make every detail feel generous.",
    cover: "/images/al-qaysar/cover.webp",
    featured: true,
    color: "#D9FF3F",
    role: ["Art direction", "Graphic design", "Video editing"],
    media: [
      { src: "/images/al-qaysar/cover.webp", type: "image", alt: "Al Qaysar campaign artwork" },
      { src: "/images/al-qaysar/catering.webp", type: "image", alt: "Catering campaign visual" },
      { src: "/videos/al-qaysar/reel.mp4", type: "video", alt: "Al Qaysar social campaign reel" }
    ]
  },
  {
    id: "lobo",
    title: "A night with Lobo",
    client: "Lobo",
    category: "Brand Campaign",
    year: "2026",
    description: "A visual campaign universe spanning launch content, poster design and social-first edits.",
    cover: "/images/lobo/cover.webp",
    featured: true,
    color: "#FF7938",
    role: ["Campaign design", "Photography", "Video editing"],
    media: [
      { src: "/images/lobo/cover.webp", type: "image", alt: "Lobo campaign artwork" },
      { src: "/images/lobo/poster.webp", type: "image", alt: "Lobo event poster" },
      { src: "/videos/lobo/reel.mp4", type: "video", alt: "Lobo launch reel" }
    ]
  },
  {
    id: "progroup",
    title: "Made to move",
    client: "Progroup",
    category: "Digital Content",
    year: "2026",
    description: "A collection of digital-first campaign assets, reels and static advertisements.",
    cover: "/images/progroup/cover.webp",
    featured: true,
    color: "#B9A5FF",
    role: ["Content production", "Graphic design", "Editing"],
    media: [
      { src: "/images/progroup/cover.webp", type: "image", alt: "Progroup campaign visual" },
      { src: "/videos/progroup/reel.mp4", type: "video", alt: "Progroup campaign reel" }
    ]
  },
  {
    id: "star-creatives",
    title: "Stories on screen",
    client: "Star Creatives / Star Cinema",
    category: "Entertainment",
    year: "2025",
    description: "Digital and print creative assets, motion-led content and social media materials for entertainment properties.",
    cover: "/images/star-creatives/cover.webp",
    featured: true,
    color: "#FF8FCB",
    role: ["Multimedia production", "Layout design", "Social content"],
    media: [
      { src: "/images/star-creatives/cover.webp", type: "image", alt: "Entertainment creative artwork" },
      { src: "/videos/star-creatives/feature.mp4", type: "video", alt: "Entertainment video edit" }
    ]
  },
  {
    id: "ap-creative",
    title: "Ideas in motion",
    client: "AP Creative",
    category: "Creative Studio",
    year: "2026",
    description: "A mix of studio content, animated posters, calling card design and social video edits.",
    cover: "/images/ap-creative/cover.webp",
    color: "#3457FF",
    role: ["Multimedia design", "Motion graphics", "Video editing"],
    media: [
      { src: "/images/ap-creative/cover.webp", type: "image", alt: "AP Creative project artwork" },
      { src: "/videos/ap-creative/reel.mp4", type: "video", alt: "AP Creative reel" }
    ]
  },
  {
    id: "neon",
    title: "After dark",
    client: "Neon Nights",
    category: "Brand Identity",
    year: "2026",
    description: "A nightlife visual direction with cocktail posters, carousel assets and booth design.",
    cover: "/images/neon/cover.webp",
    color: "#164B38",
    role: ["Visual identity", "Graphic design", "Art direction"],
    media: [
      { src: "/images/neon/cover.webp", type: "image", alt: "Neon Nights visual identity" },
      { src: "/images/neon/cocktail.webp", type: "image", alt: "Neon cocktail poster" }
    ]
  },
  {
    id: "oculto",
    title: "A little mystery",
    client: "Oculto",
    category: "Campaign Design",
    year: "2026",
    description: "A campaign set exploring atmosphere, typography and social-first layouts.",
    cover: "/images/oculto/cover.webp",
    color: "#FF7938",
    role: ["Graphic design", "Campaign layout"],
    media: [
      { src: "/images/oculto/cover.webp", type: "image", alt: "Oculto campaign visual" }
    ]
  }
];

export const categories = ["All", "Campaign & Content", "Brand Campaign", "Digital Content", "Entertainment", "Creative Studio", "Brand Identity", "Campaign Design"];
