import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project, i, total }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const isLast = i === total - 1;
    if (isLast) return;

    const st = ScrollTrigger.create({
      trigger: card,
      start: "top top+=88",
      endTrigger: `[data-project-index="${total - 1}"]`,
      end: "top top+=88",
      pin: false,
      onUpdate: (self) => {
        const scale = gsap.utils.interpolate(1, 0.92, self.progress);
        const opacity = gsap.utils.interpolate(1, 0.5, self.progress);
        gsap.set(card, { scale, opacity });
      },
    });

    return () => st.kill();
  }, [i, total]);

  return (
    <div
      ref={cardRef}
      data-project-index={i}
      className="sticky top-16 flex min-h-[80svh] flex-col justify-center border-t border-bone/10 bg-ink px-6 py-14 md:top-20 md:px-12 md:py-20"
      style={{ zIndex: i + 1 }}
    >
      <div className="grid gap-8 md:grid-cols-12 md:gap-10">
        <div className="flex items-start justify-between md:order-1 md:col-span-3 md:flex-col md:justify-start md:gap-8">
          <span className="font-display text-6xl font-semibold text-transparent [-webkit-text-stroke:1px_var(--color-bone-dim)] md:text-8xl">
            {project.index}
          </span>
          <div className="text-right md:text-left">
            <p className="text-xs uppercase tracking-[0.2em] text-lime">
              {project.tag}
            </p>
            <p className="mt-2 text-sm text-bone-dim">{project.role}</p>
            <p className="text-sm text-bone-dim">{project.year}</p>
          </div>
        </div>

        <div className="md:order-3 md:col-span-4">
          <ProjectVisual variant={project.visual} index={project.index} />
        </div>

        <div className="md:order-2 md:col-span-5">
          <h3 className="font-display text-[9vw] font-semibold leading-[0.95] text-bone md:text-[3.2rem]">
            {project.name}
          </h3>
          <p className="mt-6 text-base text-bone-dim md:text-lg">
            {project.description}
          </p>

          <ul className="mt-6 flex flex-col gap-2">
            {project.points.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm text-bone-dim md:text-base"
              >
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-bone/15 px-3 py-1 text-xs text-bone-dim"
                >
                  {s}
                </span>
              ))}
            </div>

            <MagneticButton
              as="a"
              href={project.links.demo}
              className="ml-auto inline-flex items-center gap-2 text-sm font-medium text-bone underline decoration-lime decoration-2 underline-offset-4"
            >
              View project ↗
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}
