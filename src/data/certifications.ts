export type Certification = {
  title: string;
  issuer: string;
  date: string;
  duration: string;
  description: string;
  topics: string[];
  credential?: string;
  icon: "sparkles" | "cpu";
};

export const certifications: Certification[] = [
  {
    title: "AI Fellowship",
    issuer: "Fusemachines",
    date: "October 2025",
    duration: "Six-month intensive program",
    description:
      "A structured fellowship covering the mathematical foundations and practical implementation of modern machine learning and deep learning.",
    topics: [
      "Mathematics for AI",
      "Machine Learning",
      "Regression",
      "Support Vector Machines",
      "Decision Trees",
      "Random Forest",
      "Artificial Neural Networks",
      "Convolutional Neural Networks",
    ],
    credential: "Certificate available on request",
    icon: "sparkles",
  },
  {
    title: "Basic Electronics & Robotics",
    issuer: "Purnachandi Boarding Higher Secondary School",
    date: "October 2014",
    duration: "Foundational training",
    description:
      "Hands-on introduction to electronics and robotics through breadboard experiments, lighting circuits, and the assembly of a line-following robot.",
    topics: [
      "Basic electronics",
      "Breadboard experiments",
      "Lighting combinations",
      "Line-following robot",
      "Circuit assembly",
      "Applied problem solving",
    ],
    credential: "Certificate available on request",
    icon: "cpu",
  },
];

export const learningNote = {
  title: "Currently learning",
  items: ["Agent evaluation", "Vision-language models", "Scientific machine learning", "Research software engineering"],
};
