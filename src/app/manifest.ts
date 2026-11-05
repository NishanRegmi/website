import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — Data Science, AI & Research`,
    short_name: "Nishan Regmi",
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f4f2eb",
    theme_color: "#0b1b16",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
