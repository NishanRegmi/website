export type ProjectCategory =
  | "AI"
  | "Machine Learning"
  | "Deep Learning"
  | "Computer Vision"
  | "AI Agents"
  | "Web Applications";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  categories: ProjectCategory[];
  technologies: string[];
  visual: "galaxy" | "rag" | "agent" | "speech";
  featured: boolean;
  github?: string;
  demo?: string;
  overview: string;
  challenge: string;
  approach: string[];
  outcome: string;
  metrics?: { label: string; value: string }[];
};

export const projectCategories: ProjectCategory[] = [
  "AI",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "AI Agents",
  "Web Applications",
];

export const projects: Project[] = [
  {
    slug: "galaxy-image-classification",
    title: "Galaxy Image Classification",
    summary:
      "A deep learning study comparing CNN, ResNet50, Vision Transformer, and Hybrid CNN–ViT models for galaxy morphology classification.",
    year: "2026",
    categories: ["Machine Learning", "Deep Learning", "Computer Vision"],
    technologies: ["Python", "PyTorch", "Computer Vision", "Deep Learning"],
    visual: "galaxy",
    featured: true,
    github: "https://github.com/NishanRegmi",
    overview:
      "My master's thesis project investigates how different visual architectures understand galaxy morphology. Using Galaxy Zoo 2 imagery, I compared convolutional networks with transformer-based models under a shared evaluation protocol.",
    challenge:
      "Astronomical images are noisy, highly imbalanced in subtle ways, and often require domain expertise to label. The central question was whether modern pretrained architectures genuinely improve on a carefully trained convolutional baseline — and where those improvements appear.",
    approach: [
      "Prepared a reproducible Galaxy Zoo 2 pipeline for the spiral-versus-smooth binary task.",
      "Trained a baseline CNN, pretrained ResNet50, Vision Transformer, and a hybrid CNN–ViT model.",
      "Evaluated each model with accuracy, precision, recall, F1-score, ROC-AUC, and confusion matrices.",
      "Compared local feature extraction with global self-attention and studied the practical trade-offs.",
    ],
    outcome:
      "The project produced a controlled architectural comparison and a clear research narrative around when adding capacity or attention genuinely helps scientific image classification. The thesis is available on request, with a public-facing research summary on this site.",
    metrics: [
      { label: "Dataset", value: "Galaxy Zoo 2" },
      { label: "Task", value: "Binary classification" },
      { label: "Architectures", value: "4 compared" },
      { label: "Metrics", value: "6 reported" },
    ],
  },
  {
    slug: "rag-pdf-chatbot",
    title: "RAG PDF Chatbot",
    summary:
      "An AI-powered assistant that answers questions grounded in uploaded PDF documents using retrieval-augmented generation.",
    year: "2026",
    categories: ["AI", "Machine Learning", "Web Applications"],
    technologies: ["Python", "LangChain", "LLMs", "Vector Database"],
    visual: "rag",
    featured: true,
    github: "https://github.com/NishanRegmi",
    overview:
      "A document-grounded chatbot designed to make long PDFs easier to explore. Instead of relying on the language model's parametric memory, the system retrieves relevant passages and answers with traceable context.",
    challenge:
      "Long documents contain more information than a model can fit into a prompt, and naive chunking can separate an answer from its context. The system needs useful retrieval, careful prompt construction, and a clear way to inspect the evidence behind an answer.",
    approach: [
      "Built a PDF ingestion pipeline with text extraction, cleaning, and overlapping chunking.",
      "Created embeddings and stored them in a vector database for semantic retrieval.",
      "Connected retrieval to an LLM through a LangChain question-answering flow.",
      "Designed the interface around evidence, source snippets, and multi-document conversation.",
    ],
    outcome:
      "The project demonstrates an end-to-end retrieval-augmented generation workflow, from document ingestion to grounded response generation, with an emphasis on traceability rather than fluent but unsupported answers.",
    metrics: [
      { label: "Paradigm", value: "RAG" },
      { label: "Pipeline", value: "Ingest → retrieve → answer" },
      { label: "Interface", value: "Chat" },
      { label: "Storage", value: "Vector DB" },
    ],
  },
  {
    slug: "langgraph-ai-agent",
    title: "AI Agent with LangGraph",
    summary:
      "An agent-based application using LangGraph to coordinate structured AI workflows, tool use, and stateful reasoning.",
    year: "2025",
    categories: ["AI", "AI Agents", "Web Applications"],
    technologies: ["Python", "LangGraph", "LangChain", "LLMs"],
    visual: "agent",
    featured: true,
    github: "https://github.com/NishanRegmi",
    overview:
      "An exploration of how far a language model can be treated as one component inside a larger, inspectable system. The agent uses a graph of states and tools rather than a single open-ended prompt.",
    challenge:
      "Agentic applications become difficult to debug when every decision is buried inside a model call. The project explores how explicit control flow, typed state, and tool boundaries can make behaviour easier to reason about.",
    approach: [
      "Modeled the workflow as a graph of nodes with explicit transitions and state.",
      "Connected language-model reasoning to external tools for retrieval and computation.",
      "Added routing and stopping conditions to keep the agent inside useful bounds.",
      "Focused on observability: what the agent did, which tool it used, and why the workflow ended.",
    ],
    outcome:
      "The result is a practical foundation for building tool-using agents that remain understandable to their developers, with a clearer separation between reasoning, action, and orchestration.",
    metrics: [
      { label: "Framework", value: "LangGraph" },
      { label: "Pattern", value: "Stateful graph" },
      { label: "Capability", value: "Tool use" },
      { label: "Focus", value: "Observability" },
    ],
  },
  {
    slug: "speech-to-text-subtitles",
    title: "Speech-to-Text Subtitle Generator",
    summary:
      "A real-time speech-to-text application that turns spoken audio into editable subtitle segments using Whisper.",
    year: "2025",
    categories: ["AI", "Machine Learning", "Web Applications"],
    technologies: ["Python", "Whisper", "Streamlit"],
    visual: "speech",
    featured: true,
    github: "https://github.com/NishanRegmi",
    overview:
      "A lightweight prototype for turning speech into usable subtitles. The application records or accepts audio, transcribes it with Whisper, and presents timestamped text for review and export.",
    challenge:
      "Raw transcription is only part of a usable subtitle workflow. Audio needs sensible chunking, transcripts need readable segmentation, and the user needs a way to correct model errors before export.",
    approach: [
      "Integrated Whisper for speech recognition through a Python backend.",
      "Built a Streamlit interface for recording, upload, and transcript review.",
      "Formatted timestamped output into subtitle-ready segments.",
      "Kept the workflow local-first so users can inspect the result before using it.",
    ],
    outcome:
      "The prototype shows how a strong open speech model can be wrapped in a focused interface that supports real subtitle work, with an emphasis on review and editability rather than one-click automation alone.",
    metrics: [
      { label: "Model", value: "Whisper" },
      { label: "Input", value: "Speech" },
      { label: "Output", value: "Timed subtitles" },
      { label: "UI", value: "Streamlit" },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
