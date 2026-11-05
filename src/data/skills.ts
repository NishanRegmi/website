export type SkillGroup = {
  title: string;
  icon: "code" | "brain" | "sparkles" | "chart" | "terminal" | "cloud";
  description: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming & Data",
    icon: "code",
    description: "The languages and foundations I use to turn questions into experiments.",
    skills: ["Python", "R", "SQL"],
  },
  {
    title: "Machine Learning & Deep Learning",
    icon: "brain",
    description: "Classical learning, neural architectures, and the craft of model evaluation.",
    skills: [
      "Scikit-learn",
      "PyTorch",
      "Machine Learning",
      "Deep Learning",
      "CNN",
      "Transformers",
    ],
  },
  {
    title: "AI & LLM Technologies",
    icon: "sparkles",
    description: "Retrieval, orchestration, and systems that use language models as components.",
    skills: ["LangChain", "LangGraph", "Hugging Face", "RAG", "AI Agents"],
  },
  {
    title: "Data & Visualization",
    icon: "chart",
    description: "Exploring, shaping, and communicating data before modelling it.",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly"],
  },
  {
    title: "Development & Deployment",
    icon: "terminal",
    description: "Reproducible workflows and the path from notebook to usable service.",
    skills: ["FastAPI", "Docker", "Git", "GitHub"],
  },
  {
    title: "Cloud Platforms",
    icon: "cloud",
    description: "Compute and storage foundations for applied machine learning work.",
    skills: ["AWS", "Azure"],
  },
];

export const workingPrinciples = [
  {
    number: "01",
    title: "Question before model",
    detail: "I start with the scientific question and the evaluation that would make an answer trustworthy.",
  },
  {
    number: "02",
    title: "Reproducibility by default",
    detail: "Pinned environments, fixed seeds, and run-level artefacts make results easier to defend.",
  },
  {
    number: "03",
    title: "Communicate the uncertainty",
    detail: "A useful result includes its failure modes, not only its best headline number.",
  },
];
