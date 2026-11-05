export const site = {
  name: "Nishan Regmi",
  initials: "NR",
  url: "https://nishanregmi.com.np",
  title: "Nishan Regmi — Data Science, AI & Research",
  description:
    "Nishan Regmi is a Data Science graduate with a background in Physics, working at the intersection of artificial intelligence, machine learning, computer vision, and scientific research.",
  location: "Kathmandu, Nepal",
  email: "nishanregmi5@gmail.com",
  availability: "Open to PhD opportunities & research collaborations",
  cvPath: "/nishan-regmi-cv.pdf",
  // Optional Formspree/Web3Forms endpoint. Empty = prefilled mailto fallback.
  // Set NEXT_PUBLIC_CONTACT_ENDPOINT in the environment to enable posting.
  formEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/NishanRegmi",
      handle: "@NishanRegmi",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nishan-regmi-75057b328/",
      handle: "in/nishan-regmi",
      icon: "linkedin",
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?view_op=search_authors&mauthors=Nishan+Regmi",
      handle: "Nishan Regmi",
      icon: "scholar",
    },
    {
      label: "Email",
      href: "mailto:nishanregmi5@gmail.com",
      handle: "nishanregmi5@gmail.com",
      icon: "mail",
    },
  ],
} as const;

export type SocialIcon = (typeof site.socials)[number]["icon"];

export type NavItem = {
  label: string;
  href: string;
  id: string;
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Research", href: "/#research", id: "research" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Education", href: "/#education", id: "education" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Publications", href: "/#publications", id: "publications" },
  { label: "Experience", href: "/#experience", id: "experience" },
  { label: "Certifications", href: "/#certifications", id: "certifications" },
  { label: "Blog", href: "/#blog", id: "blog" },
  { label: "Gallery", href: "/#gallery", id: "gallery" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const journey = [
  {
    step: "01",
    title: "Physics",
    detail: "Learning to ask precise questions about complex systems.",
    years: "B.Sc. · 2016–2021",
  },
  {
    step: "02",
    title: "Data Science",
    detail: "Turning observations into evidence with statistical thinking.",
    years: "M.Sc. · 2024–2026",
  },
  {
    step: "03",
    title: "Artificial Intelligence",
    detail: "Building systems that learn, see, reason, and assist.",
    years: "Focus · Present",
  },
  {
    step: "04",
    title: "Research",
    detail: "Connecting rigorous methods to meaningful questions.",
    years: "Next · PhD",
  },
];

export const heroFocus = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "AI Research",
  "AI Agents",
] as const;
