export type ResearchInterest = {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: "brain" | "vision" | "atom" | "workflow";
  tags: string[];
};

export const researchInterests: ResearchInterest[] = [
  {
    number: "01",
    title: "Artificial Intelligence & Machine Learning",
    shortTitle: "AI & Machine Learning",
    description:
      "Developing intelligent systems that learn from data, recognise patterns, and support decision-making across scientific and real-world applications.",
    icon: "brain",
    tags: ["Representation learning", "Evaluation", "Scientific ML"],
  },
  {
    number: "02",
    title: "Deep Learning & Computer Vision",
    shortTitle: "Deep Learning & Vision",
    description:
      "Exploring neural networks, image classification, representation learning, and the application of deep models to complex visual data.",
    icon: "vision",
    tags: ["CNNs", "Vision Transformers", "Visual reasoning"],
  },
  {
    number: "03",
    title: "AI for Scientific Research",
    shortTitle: "AI for Science",
    description:
      "Combining a physics background with AI and data-driven methods to explore scientific problems and advance computational research.",
    icon: "atom",
    tags: ["Physics-informed ML", "Scientific computing", "Discovery"],
  },
  {
    number: "04",
    title: "AI Agents & Agentic Systems",
    shortTitle: "AI Agents",
    description:
      "Studying intelligent agents, autonomous workflows, multi-agent systems, tool use, and orchestration frameworks such as LangGraph.",
    icon: "workflow",
    tags: ["Tool use", "LangGraph", "Multi-agent systems"],
  },
];

export const thesis = {
  eyebrow: "Master's thesis · 2026",
  title:
    "Comparative Study of CNN, ResNet50, ViT and Hybrid CNN–ViT on Galaxy Image Classification",
  shortTitle: "Galaxy image classification",
  area: "Computer Vision & Deep Learning",
  institution: "Tribhuvan University",
  year: "2026",
  dataset: "Galaxy Zoo 2",
  task: "Spiral vs. smooth galaxy classification",
  models: ["CNN", "ResNet50", "Vision Transformer", "Hybrid CNN–ViT"],
  metrics: ["Accuracy", "Precision", "Recall", "F1-score", "ROC-AUC", "Confusion Matrix"],
  abstract:
    "This study investigates how convolutional and transformer-based architectures behave on galaxy morphology classification using the Galaxy Zoo 2 dataset. A baseline CNN, a pretrained ResNet50, a Vision Transformer, and a hybrid CNN–ViT model are compared under a shared experimental protocol. The work focuses not only on aggregate classification performance, but also on the trade-offs between local feature extraction and global self-attention, the consistency of evaluation across classes, and the practical considerations of applying modern vision models to scientific image data.",
  highlights: [
    "A controlled comparison of four visual architectures on the same two-class task.",
    "Evaluation beyond accuracy, including class-level and ranking-oriented metrics.",
    "An exploration of hybrid architectures that combine convolutional locality with transformer context.",
    "A research workflow designed around reproducibility and transparent reporting.",
  ],
  href: "/research/galaxy-classification",
};

export const thesisModels = [
  {
    name: "CNN",
    label: "Local baseline",
    description: "A compact convolutional network trained from scratch to establish a task-specific baseline.",
  },
  {
    name: "ResNet50",
    label: "Transfer learning",
    description: "A deep residual network used to test the value of pretrained hierarchical visual features.",
  },
  {
    name: "ViT",
    label: "Global attention",
    description: "A Vision Transformer that models long-range relationships between image patches.",
  },
  {
    name: "Hybrid CNN–ViT",
    label: "Combined representation",
    description: "A hybrid design that brings convolutional inductive bias together with transformer context.",
  },
];

export const thesisMethod = [
  {
    number: "01",
    title: "Frame the task",
    detail:
      "Galaxy morphology is a visual classification problem with meaningful scientific consequences. The study uses Galaxy Zoo 2 images and focuses on the spiral-versus-smooth distinction.",
  },
  {
    number: "02",
    title: "Hold the protocol constant",
    detail:
      "All four architectures are compared using the same data splits, preprocessing pipeline, augmentation policy, and evaluation framework wherever practical.",
  },
  {
    number: "03",
    title: "Look beyond a single number",
    detail:
      "Accuracy, precision, recall, F1-score, ROC-AUC, and confusion matrices are reported together so class behaviour and error patterns remain visible.",
  },
  {
    number: "04",
    title: "Interpret the trade-offs",
    detail:
      "The comparison considers computational cost, data efficiency, local-versus-global feature learning, and what each architecture makes easier or harder to explain.",
  },
];

export const researchQuestions = [
  "Do pretrained visual representations consistently outperform task-specific convolutional networks on astronomical images?",
  "What does global self-attention add when galaxy morphology is often defined by local structure?",
  "Can a hybrid CNN–ViT architecture offer a better accuracy–efficiency trade-off than either family alone?",
];
