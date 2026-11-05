export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  summary: string;
  highlights: string[];
  skills: string[];
  current?: boolean;
};

export const experiences: ExperienceEntry[] = [
  {
    company: "CloudFactory",
    role: "Data & AI Training Associate",
    period: "2023 — Present",
    location: "Kathmandu, Nepal",
    type: "Data operations · AI enablement",
    current: true,
    summary:
      "Work at the data layer that makes machine learning systems possible: preparing, reviewing, and improving the quality of information that feeds AI workflows at scale.",
    highlights: [
      "Processed and prepared structured and unstructured data for large-scale operational workflows.",
      "Segregated, verified, and quality-checked datasets to keep training and evaluation inputs consistent.",
      "Supported AI and machine-learning data pipelines with attention to accuracy, completeness, and traceability.",
      "Collaborated with quality and delivery teams to investigate discrepancies and improve process reliability.",
    ],
    skills: ["Data processing", "Data quality", "Large-scale data", "AI workflows"],
  },
];
