export type EducationEntry = {
  degree: string;
  abbreviation: string;
  institution: string;
  location: string;
  period: string;
  result: string;
  resultLabel: string;
  summary: string;
  coursework: string[];
  thesis?: string;
  accent: string;
};

export const education: EducationEntry[] = [
  {
    degree: "Master of Science in Data Science",
    abbreviation: "M.Sc.",
    institution: "Tribhuvan University",
    location: "Kathmandu, Nepal",
    period: "2024 — 2026",
    result: "First Division",
    resultLabel: "Academic result",
    summary:
      "Graduate study in data science deepened my foundations in statistics, machine learning, deep learning, and intelligent systems. It also gave me the language and methods to turn scientific curiosity into reproducible computational experiments.",
    coursework: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Statistical Inference",
      "Data Engineering",
      "Research Methods",
    ],
    thesis:
      "Comparative Study of CNN, ResNet50, ViT and Hybrid CNN–ViT on Galaxy Image Classification",
    accent: "emerald",
  },
  {
    degree: "Bachelor of Science in Physics",
    abbreviation: "B.Sc.",
    institution: "Patan Multiple Campus",
    location: "Lalitpur, Nepal",
    period: "2016 — 2021",
    result: "Second Division",
    resultLabel: "Academic result",
    summary:
      "Physics taught me how to build models of reality, reason from first principles, and remain comfortable with uncertainty. Those habits now shape how I design experiments, read evidence, and approach machine learning research.",
    coursework: [
      "Classical Mechanics",
      "Quantum Mechanics",
      "Electromagnetism",
      "Mathematical Physics",
      "Statistical Physics",
      "Computational Physics",
    ],
    accent: "copper",
  },
];

export const educationBridge = {
  eyebrow: "The throughline",
  quote:
    "Physics taught me to ask why. Data science taught me to ask how we know. AI research is where those two questions meet.",
  detail:
    "My move from physics into data science was not a departure from science — it was an extension of it. The same curiosity that drew me to the behaviour of physical systems now draws me to representation learning, visual intelligence, and agents that can reason with tools.",
};
