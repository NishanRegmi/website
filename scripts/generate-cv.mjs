import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { mkdir, writeFile } from "node:fs/promises";

const doc = await PDFDocument.create();
const body = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);
const serif = await doc.embedFont(StandardFonts.TimesRoman);
const serifBold = await doc.embedFont(StandardFonts.TimesRomanBold);

const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 52;
const contentWidth = pageWidth - margin * 2;

const colors = {
  forest: rgb(0.043, 0.106, 0.086),
  paper: rgb(0.969, 0.961, 0.937),
  ink: rgb(0.063, 0.125, 0.106),
  muted: rgb(0.35, 0.4, 0.38),
  accent: rgb(0.114, 0.42, 0.341),
  copper: rgb(0.678, 0.388, 0.208),
  line: rgb(0.85, 0.84, 0.8),
  faint: rgb(0.92, 0.91, 0.88),
};

let page;
let y;

function addPage() {
  page = doc.addPage([pageWidth, pageHeight]);
  page.drawRectangle({
    x: 0,
    y: 0,
    width: pageWidth,
    height: pageHeight,
    color: colors.paper,
  });
  return page;
}

function wrapText(text, font, size, maxWidth) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(test, size) > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawWrapped(text, {
  size = 9,
  font = body,
  color = colors.muted,
  lineHeight = 1.5,
  x = margin,
  maxWidth = contentWidth,
  gap = 0,
} = {}) {
  const lineHeightPx = size * lineHeight;
  const lines = wrapText(text, font, size, maxWidth);
  for (const line of lines) {
    if (y - size < 54) {
      addPage();
      y = pageHeight - 64;
    }
    page.drawText(line, { x, y, size, font, color });
    y -= lineHeightPx;
  }
  y -= gap;
}

function section(title) {
  if (y < 110) {
    addPage();
    y = pageHeight - 64;
  }
  y -= 13;
  page.drawText(title.toUpperCase(), {
    x: margin,
    y,
    size: 8,
    font: bold,
    color: colors.accent,
  });
  page.drawLine({
    start: { x: margin, y: y - 6 },
    end: { x: pageWidth - margin, y: y - 6 },
    thickness: 0.6,
    color: colors.line,
  });
  y -= 20;
}

function entryHeader(left, right, size = 10.5, font = bold) {
  page.drawText(left, { x: margin, y, size, font, color: colors.ink });
  if (right) {
    const width = body.widthOfTextAtSize(right, 8);
    page.drawText(right, {
      x: pageWidth - margin - width,
      y: y + 0.8,
      size: 8,
      font: body,
      color: colors.muted,
    });
  }
  y -= size * 1.45;
}

function bullet(text) {
  page.drawCircle({
    x: margin + 3,
    y: y + 3.2,
    size: 1.4,
    color: colors.accent,
  });
  drawWrapped(text, { x: margin + 12, maxWidth: contentWidth - 12, size: 8.8 });
}

function drawHeader() {
  page.drawRectangle({
    x: 0,
    y: pageHeight - 196,
    width: pageWidth,
    height: 196,
    color: colors.forest,
  });
  page.drawCircle({
    x: pageWidth - 58,
    y: pageHeight - 50,
    size: 84,
    borderColor: rgb(0.95, 0.95, 0.93),
    borderWidth: 0.5,
    opacity: 0,
  });
  page.drawCircle({
    x: pageWidth - 50,
    y: pageHeight - 42,
    size: 58,
    borderColor: rgb(0.48, 0.81, 0.7),
    borderWidth: 0.6,
    opacity: 0.35,
  });
  page.drawCircle({
    x: pageWidth - 50,
    y: pageHeight - 42,
    size: 42,
    borderColor: rgb(0.95, 0.95, 0.93),
    borderWidth: 0.5,
    opacity: 0.14,
  });

  page.drawText("Nishan Regmi", {
    x: margin,
    y: pageHeight - 74,
    size: 32,
    font: serifBold,
    color: colors.paper,
  });
  page.drawText("Data Science Graduate  ·  AI & Machine Learning  ·  Aspiring Researcher", {
    x: margin,
    y: pageHeight - 96,
    size: 9.5,
    font: body,
    color: rgb(0.72, 0.8, 0.76),
  });
  page.drawLine({
    start: { x: margin, y: pageHeight - 114 },
    end: { x: margin + 70, y: pageHeight - 114 },
    thickness: 1.2,
    color: colors.copper,
  });

  const contactLines = [
    "nishanregmi5@gmail.com  ·  Kathmandu, Nepal",
    "nishanregmi.com.np  ·  github.com/NishanRegmi",
    "linkedin.com/in/nishan-regmi-75057b328",
  ];
  let cy = pageHeight - 142;
  for (const line of contactLines) {
    page.drawText(line, {
      x: margin,
      y: cy,
      size: 8.4,
      font: body,
      color: rgb(0.73, 0.79, 0.76),
    });
    cy -= 14;
  }
  y = pageHeight - 224;
}

addPage();
drawHeader();

section("Profile");
drawWrapped(
  "Data Science graduate with a background in Physics, working at the intersection of artificial intelligence, machine learning, computer vision, and scientific research. Interested in developing and evaluating intelligent systems that can address meaningful scientific and real-world problems. Experienced in data quality and AI training workflows, with a strong foundation in quantitative reasoning, deep learning, and reproducible experimentation.",
  { size: 9, lineHeight: 1.55, gap: 5 }
);

section("Research interests");
drawWrapped(
  "Artificial Intelligence  ·  Machine Learning  ·  Deep Learning  ·  Computer Vision  ·  AI Agents  ·  Scientific Machine Learning  ·  Data-Driven Research",
  { size: 9, color: colors.ink, lineHeight: 1.55, gap: 3 }
);

section("Education");
entryHeader("M.Sc. in Data Science — Tribhuvan University", "2024 — 2026");
drawWrapped("Kathmandu, Nepal  ·  First Division", {
  size: 8.5,
  color: colors.muted,
  lineHeight: 1.4,
  gap: 2,
});
drawWrapped(
  "Coursework: Machine Learning, Deep Learning, Computer Vision, Natural Language Processing, Statistical Inference, Data Engineering, Research Methods.",
  { size: 8.5, lineHeight: 1.45, gap: 2 }
);
drawWrapped(
  "Thesis: Comparative Study of CNN, ResNet50, ViT and Hybrid CNN–ViT on Galaxy Image Classification.",
  { size: 8.5, color: colors.ink, lineHeight: 1.45, gap: 8 }
);

entryHeader("B.Sc. in Physics — Patan Multiple Campus", "2016 — 2021");
drawWrapped("Lalitpur, Nepal  ·  Second Division", {
  size: 8.5,
  color: colors.muted,
  lineHeight: 1.4,
  gap: 2,
});
drawWrapped(
  "Coursework: Classical Mechanics, Quantum Mechanics, Electromagnetism, Mathematical Physics, Statistical Physics, Computational Physics.",
  { size: 8.5, lineHeight: 1.45, gap: 5 }
);

section("Selected research");
entryHeader("Galaxy Image Classification — Master's thesis", "2026");
drawWrapped(
  "A comparative study of CNN, ResNet50, Vision Transformer, and Hybrid CNN–ViT architectures on Galaxy Zoo 2, classifying spiral versus smooth galaxies. Evaluated with accuracy, precision, recall, F1-score, ROC-AUC, and confusion matrices under a shared experimental protocol.",
  { size: 8.7, lineHeight: 1.5, gap: 2 }
);
drawWrapped(
  "Keywords: Computer Vision, Deep Learning, Scientific ML, Reproducibility.",
  { size: 8.2, color: colors.accent, lineHeight: 1.4, gap: 2 }
);

addPage();
y = pageHeight - 64;
page.drawText("Nishan Regmi  ·  Curriculum Vitae", {
  x: margin,
  y,
  size: 8,
  font: bold,
  color: colors.accent,
});
page.drawText("continued", {
  x: pageWidth - margin - body.widthOfTextAtSize("continued", 8),
  y,
  size: 8,
  font: body,
  color: colors.muted,
});
y -= 8;
page.drawLine({
  start: { x: margin, y },
  end: { x: pageWidth - margin, y },
  thickness: 0.6,
  color: colors.line,
});
y -= 28;

section("Projects");
entryHeader("RAG PDF Chatbot", "2026");
drawWrapped(
  "Document-grounded question answering using retrieval-augmented generation, LangChain, embeddings, and a vector database. Built an ingestion and retrieval pipeline with source-aware answers.",
  { size: 8.7, lineHeight: 1.5, gap: 7 }
);
entryHeader("AI Agent with LangGraph", "2025");
drawWrapped(
  "Stateful tool-using agent workflow built as an explicit graph with routing, observation, and stopping conditions. Focused on inspectability and bounded autonomy.",
  { size: 8.7, lineHeight: 1.5, gap: 7 }
);
entryHeader("Speech-to-Text Subtitle Generator", "2025");
drawWrapped(
  "A Python and Streamlit application using Whisper to convert speech into timestamped, editable subtitle segments.",
  { size: 8.7, lineHeight: 1.5, gap: 5 }
);

section("Skills");
const skillRows = [
  ["Programming & data", "Python, R, SQL, Pandas, NumPy"],
  ["ML & deep learning", "Scikit-learn, PyTorch, CNN, Transformers, Deep Learning"],
  ["AI & LLM technologies", "LangChain, LangGraph, Hugging Face, RAG, AI Agents"],
  ["Data & visualization", "Matplotlib, Seaborn, Plotly"],
  ["Development & deployment", "FastAPI, Docker, Git, GitHub"],
  ["Cloud platforms", "AWS, Azure"],
];
for (const [label, value] of skillRows) {
  page.drawText(label, {
    x: margin,
    y,
    size: 8.5,
    font: bold,
    color: colors.ink,
  });
  drawWrapped(value, {
    x: margin + 150,
    maxWidth: contentWidth - 150,
    size: 8.4,
    lineHeight: 1.45,
  });
  y -= 1;
}

section("Experience");
entryHeader("CloudFactory — Data & AI Training Associate", "2023 — Present");
drawWrapped("Kathmandu, Nepal", {
  size: 8.5,
  color: colors.muted,
  lineHeight: 1.4,
  gap: 2,
});
bullet("Processed, prepared, and segregated structured and unstructured data for large-scale workflows.");
bullet("Performed quality checks to keep training and evaluation inputs accurate, complete, and traceable.");
bullet("Supported AI and machine-learning data pipelines with attention to consistency and process reliability.");

section("Certifications & training");
entryHeader("AI Fellowship — Fusemachines", "2025");
drawWrapped(
  "Six-month intensive program covering mathematics for AI, machine learning, regression, support vector machines, decision trees, random forests, artificial neural networks, and convolutional neural networks.",
  { size: 8.6, lineHeight: 1.48, gap: 6 }
);
entryHeader("Basic Electronics & Robotics — Purnachandi Boarding Higher Secondary School", "2014");
drawWrapped(
  "Foundational training in basic electronics, breadboard experiments, lighting circuits, and line-following robot assembly.",
  { size: 8.6, lineHeight: 1.48, gap: 3 }
);

section("Writing & communication");
drawWrapped(
  "Maintains a public research journal covering physics-to-AI transitions, vision architectures, AI agents, reproducibility, and evaluation practice. Comfortable presenting technical ideas in both academic and general contexts.",
  { size: 8.6, lineHeight: 1.5, gap: 3 }
);

y -= 12;
page.drawLine({
  start: { x: margin, y },
  end: { x: pageWidth - margin, y },
  thickness: 0.6,
  color: colors.line,
});
y -= 16;
page.drawText("References and thesis manuscript available on request.", {
  x: margin,
  y,
  size: 8,
  font: serif,
  color: colors.muted,
});

const pages = doc.getPages();
pages.forEach((p, index) => {
  p.drawText(`0${index + 1} / 0${pages.length}`, {
    x: pageWidth - margin - 32,
    y: 30,
    size: 7,
    font: body,
    color: rgb(0.56, 0.6, 0.58),
  });
  p.drawText("nishanregmi.com.np", {
    x: margin,
    y: 30,
    size: 7,
    font: body,
    color: rgb(0.56, 0.6, 0.58),
  });
});

await mkdir(new URL("../public", import.meta.url), { recursive: true });
const bytes = await doc.save();
await writeFile(new URL("../public/nishan-regmi-cv.pdf", import.meta.url), bytes);
console.log(`CV written (${bytes.length} bytes)`);
