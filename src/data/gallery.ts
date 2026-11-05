export type GalleryCategory =
  | "Research"
  | "Projects"
  | "Conferences"
  | "Workshops"
  | "Academic Journey"
  | "Technology Events";

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  note: string;
  aspect: "portrait" | "landscape" | "square";
  credit: string;
};

export const galleryCategories: GalleryCategory[] = [
  "Research",
  "Projects",
  "Conferences",
  "Workshops",
  "Academic Journey",
  "Technology Events",
];

export const galleryItems: GalleryItem[] = [
  {
    src: "/gallery/nebula.jpg",
    alt: "A deep space nebula filled with stars and cosmic dust",
    caption: "Under a wider sky",
    category: "Research",
    note: "The imagery that started the interest in astronomical data.",
    aspect: "landscape",
    credit: "Unsplash",
  },
  {
    src: "/gallery/observatory.jpg",
    alt: "A star-filled night sky above a mountain ridge",
    caption: "Field notes: night sky",
    category: "Academic Journey",
    note: "Physics began with looking up and asking better questions.",
    aspect: "portrait",
    credit: "Unsplash",
  },
  {
    src: "/gallery/conference.jpg",
    alt: "An audience seated at a technology conference",
    caption: "Rooms full of new ideas",
    category: "Conferences",
    note: "Learning from talks, workshops, and the people around them.",
    aspect: "landscape",
    credit: "Unsplash",
  },
  {
    src: "/gallery/robotics.jpg",
    alt: "A white humanoid robot looking toward a screen",
    caption: "Where hardware meets intelligence",
    category: "Workshops",
    note: "Robotics training: circuits, sensors, and iterative debugging.",
    aspect: "portrait",
    credit: "Unsplash",
  },
  {
    src: "/gallery/lab.jpg",
    alt: "An abstract glowing scientific visualization",
    caption: "Models of complex systems",
    category: "Research",
    note: "A visual reminder that representation is always a choice.",
    aspect: "square",
    credit: "Unsplash",
  },
  {
    src: "/gallery/workspace.jpg",
    alt: "A laptop displaying code on a desk",
    caption: "The experiment loop",
    category: "Projects",
    note: "Notebooks, baselines, and the occasional clean rerun.",
    aspect: "landscape",
    credit: "Unsplash",
  },
  {
    src: "/gallery/team.jpg",
    alt: "A team collaborating around a table",
    caption: "Research is a conversation",
    category: "Technology Events",
    note: "The best debugging sessions usually involve another person.",
    aspect: "portrait",
    credit: "Unsplash",
  },
  {
    src: "/gallery/library.jpg",
    alt: "Rows of books in a quiet library",
    caption: "Reading before building",
    category: "Academic Journey",
    note: "Literature review is part of the method, not a delay.",
    aspect: "square",
    credit: "Unsplash",
  },
  {
    src: "/gallery/circuit.jpg",
    alt: "A close-up of a complex electronic circuit board",
    caption: "Systems beneath the abstraction",
    category: "Technology Events",
    note: "From physics instruments to computing infrastructure.",
    aspect: "landscape",
    credit: "Unsplash",
  },
];
