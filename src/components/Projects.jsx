import RevealText from "./RevealText";
import ProjectCard from "./ProjectCard";
import { projects } from "../data/resume";

export default function Projects() {
  return (
    <section id="work" className="relative">
      <div className="px-6 pb-10 pt-28 md:px-12 md:pt-40">
        <RevealText
          as="span"
          className="text-xs uppercase tracking-[0.2em] text-lime"
        >
          02 — Selected Work
        </RevealText>
        <RevealText
          as="h2"
          className="mt-4 font-display text-[10vw] font-semibold leading-[0.95] text-bone md:text-[4rem]"
        >
          Things I've built
        </RevealText>
      </div>

      <div>
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            i={i}
            total={projects.length}
          />
        ))}
      </div>
    </section>
  );
}
