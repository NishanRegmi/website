import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Research } from "@/components/home/research";
import { Projects } from "@/components/home/projects";
import { Education } from "@/components/home/education";
import { Skills } from "@/components/home/skills";
import { Publications } from "@/components/home/publications";
import { Experience } from "@/components/home/experience";
import { Certifications } from "@/components/home/certifications";
import { BlogPreview } from "@/components/home/blog-preview";
import { Gallery } from "@/components/home/gallery";
import { Contact } from "@/components/home/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Research />
      <Projects />
      <Education />
      <Skills />
      <Publications />
      <Experience />
      <Certifications />
      <BlogPreview />
      <Gallery />
      <Contact />
    </>
  );
}
