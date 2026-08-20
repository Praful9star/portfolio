import { useEffect, useRef } from "react";
import gsap from "gsap";
import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";
import { profile } from "../data/resume";

export default function Hero() {
  const bgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: "#top",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-6 pb-10 pt-28 md:px-12 md:pt-32"
    >
      {/* background texture */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-bone) 1px, transparent 1px), linear-gradient(90deg, var(--color-bone) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-lime/10 blur-[120px]" />

      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-bone-dim">
        <span className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          Available for work
        </span>
        <span>{profile.location}</span>
      </div>

      <div className="mt-8">
        <h1 className="font-display leading-[0.92] font-semibold tracking-tight text-bone">
          <RevealText
            as="span"
            className="text-[13vw] md:text-[7.2vw]"
            scroll={false}
          >
            Praful
          </RevealText>
          <RevealText
            as="span"
            className="text-[13vw] md:text-[7.2vw] text-transparent [-webkit-text-stroke:1.5px_var(--color-bone)]"
            delay={0.08}
            scroll={false}
          >
            Srivastava
          </RevealText>
        </h1>

        <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-end md:justify-between">
          <RevealText
            as="p"
            delay={0.3}
            scroll={false}
            className="max-w-md text-lg text-bone-dim md:text-xl"
          >
            {profile.role}
          </RevealText>

          <div className="flex gap-3">
            <MagneticButton
              as="a"
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#work")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-sm font-medium text-ink transition-transform"
            >
              View Work ↗
            </MagneticButton>
            <MagneticButton
              as="a"
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-bone/25 px-6 py-3 text-sm font-medium text-bone transition-colors hover:border-bone/60"
            >
              Resume
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="mt-16 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-bone-dim">
        <span>Scroll to explore</span>
        <span className="h-10 w-px animate-pulse bg-bone-dim/60" />
      </div>
    </section>
  );
}
