export type PublicationType = "Thesis" | "Journal" | "Conference" | "Preprint" | "Manuscript";

export type Publication = {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  type: PublicationType;
  abstract: string;
  doi?: string;
  pdf?: string;
  url?: string;
  citation: string;
};

export const publications: Publication[] = [
  {
    title:
      "Comparative Study of CNN, ResNet50, Vision Transformer and Hybrid CNN–ViT Model on Galaxy Image Classification",
    authors: ["Nishan Regmi"],
    venue: "M.Sc. Dissertation, Tribhuvan University",
    year: "2026",
    type: "Thesis",
    abstract:
      "A comparative study of convolutional and transformer-based vision architectures for spiral-versus-smooth galaxy classification using Galaxy Zoo 2. The work evaluates CNN, ResNet50, Vision Transformer, and a Hybrid CNN–ViT model across accuracy, precision, recall, F1-score, ROC-AUC, and confusion-matrix analysis.",
    url: "/research/galaxy-classification",
    citation: `@mastersthesis{regmi2026galaxy,
  title  = {Comparative Study of CNN, ResNet50, Vision Transformer and Hybrid CNN-ViT Model on Galaxy Image Classification},
  author = {Regmi, Nishan},
  school = {Tribhuvan University},
  year   = {2026},
  type   = {Master's thesis}
}`,
  },
];

export const publicationTracks = [
  {
    label: "Journal articles",
    status: "In development",
    description:
      "Extended studies and research manuscripts will appear here when they are ready for public review.",
  },
  {
    label: "Conference papers",
    status: "Open to collaboration",
    description:
      "Short papers and workshop submissions connected to vision, scientific ML, and agent evaluation.",
  },
  {
    label: "Preprints",
    status: "Planned",
    description:
      "Early results will be shared as preprints to invite feedback before formal submission.",
  },
];
