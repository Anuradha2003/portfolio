import { About } from "@/components/About";
import { BuiltWith } from "@/components/BuiltWith";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { LabTeaser } from "@/components/LabTeaser";
import { SelectedWork } from "@/components/SelectedWork";
import { Skills } from "@/components/Skills";
import { StackMarquee } from "@/components/StackMarquee";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <StackMarquee />
      <SelectedWork />
      <LabTeaser />
      <BuiltWith />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </main>
  );
}
