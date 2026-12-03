export const PORTFOLIO_DRAFT_STORAGE_KEY = "jhonas-portfolio-editor-draft-v1";

export type MediaItem = {
  src: string;
  type: "image" | "video";
  alt: string;
  caption?: string;
  localAssetId?: string;
};

export type GallerySection = {
  id: string;
  title: string;
  media: MediaItem[];
};

export type CategoryGallery = {
  id: string;
  name: string;
  media: MediaItem[];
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
  coverLocalAssetId?: string;
  featured?: boolean;
  color: string;
  role: string[];
  media: MediaItem[];
  gallerySections?: GallerySection[];
};

// Replace the sample covers with your original project files.
// Store media under public/images or public/videos and use paths relative to public.
export const projects: Project[] = [
  {
    id: "al-qaysar",
    title: "A feast for the eyes",
    client: "Al Qaysar",
    category: "Campaign & Content",
    year: "2026",
    description: "Food-led campaign visuals, catering collateral and short-form social content built to make every detail feel generous.",
    cover: "/images/al-qaysar/cover.svg",
    featured: true,
    color: "#D9FF3F",
    role: ["Art direction", "Graphic design", "Video editing"],
    media: [{ src: "/images/al-qaysar/cover.svg", type: "image", alt: "Al Qaysar portfolio placeholder cover" }]
  },
  {
    id: "lobo",
    title: "A night with Lobo",
    client: "Lobo",
    category: "Brand Campaign",
    year: "2026",
    description: "A visual campaign collection spanning launch content, poster design and social-first edits.",
    cover: "/images/lobo/cover.svg",
    featured: true,
    color: "#FF7938",
    role: ["Campaign design", "Photography", "Video editing"],
    media: [{ src: "/images/lobo/cover.svg", type: "image", alt: "Lobo portfolio placeholder cover" }]
  },
  {
    id: "progroup",
    title: "Made to move",
    client: "Progroup",
    category: "Digital Content",
    year: "2026",
    description: "A collection of digital-first campaign assets, reels and static advertisements.",
    cover: "/images/progroup/cover.svg",
    featured: true,
    color: "#B9A5FF",
    role: ["Content production", "Graphic design", "Editing"],
    media: [{ src: "/images/progroup/cover.svg", type: "image", alt: "Progroup portfolio placeholder cover" }]
  },
  {
    id: "star-creatives",
    title: "Stories on screen",
    client: "Star Creatives / Star Cinema",
    category: "Entertainment",
    year: "2025",
    description: "Digital and print creative assets, motion-led content and social media materials for entertainment properties.",
    cover: "/images/star-creatives/cover.svg",
    featured: true,
    color: "#FF8FCB",
    role: ["Multimedia production", "Layout design", "Social content"],
    media: [{ src: "/images/star-creatives/cover.svg", type: "image", alt: "Star Creatives portfolio placeholder cover" }]
  },
  {
    id: "ap-creative",
    title: "Ideas in motion",
    client: "AP Creative",
    category: "Creative Studio",
    year: "2026",
    description: "Studio content, animated posters, calling card design and social video edits.",
    cover: "/images/ap-creative/cover.svg",
    color: "#3457FF",
    role: ["Multimedia design", "Motion graphics", "Video editing"],
    media: [{ src: "/images/ap-creative/cover.svg", type: "image", alt: "AP Creative portfolio placeholder cover" }]
  },
  {
    id: "neon",
    title: "After dark",
    client: "Neon Nights",
    category: "Brand Identity",
    year: "2026",
    description: "A nightlife visual direction with cocktail posters, carousel assets and booth design.",
    cover: "/images/neon/cover.svg",
    color: "#164B38",
    role: ["Visual identity", "Graphic design", "Art direction"],
    media: [{ src: "/images/neon/cover.svg", type: "image", alt: "Neon Nights portfolio placeholder cover" }]
  },
  {
    id: "oculto",
    title: "A little mystery",
    client: "Oculto",
    category: "Campaign Design",
    year: "2026",
    description: "A campaign set exploring atmosphere, typography and social-first layouts.",
    cover: "/images/oculto/cover.svg",
    color: "#FF7938",
    role: ["Graphic design", "Campaign layout"],
    media: [{ src: "/images/oculto/cover.svg", type: "image", alt: "Oculto portfolio placeholder cover" }]
  }
];

export const categories = ["All", "Campaign & Content", "Brand Campaign", "Digital Content", "Entertainment", "Creative Studio", "Brand Identity", "Campaign Design"];

export const categoryGalleries: CategoryGallery[] = categories.slice(1).map(name => ({
  id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  name,
  media: []
}));
