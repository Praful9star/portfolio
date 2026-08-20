import RevealText from "./RevealText";
import MagneticButton from "./MagneticButton";
import { profile } from "../data/resume";

const SOCIALS = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "Résumé (PDF)", href: "/resume.pdf" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-bone/10 px-6 py-28 md:px-12 md:py-40"
    >
      <RevealText
        as="span"
        className="text-xs uppercase tracking-[0.2em] text-lime"
      >
        05 — Contact
      </RevealText>

      <RevealText as="div" delay={0.1} className="mt-6">
        <a
          href={`mailto:${profile.email}`}
          className="group inline-block font-display text-[9vw] font-semibold leading-[0.95] text-bone transition-colors hover:text-lime md:text-[5.5rem]"
        >
          Let's build
          <br />
          something ↗
        </a>
      </RevealText>

      <div className="mt-16 flex flex-col justify-between gap-8 border-t border-bone/10 pt-8 md:flex-row md:items-end">
        <p className="max-w-sm text-sm text-bone-dim">
          Open to internships, hackathons, startup collaborations and
          interesting product problems. Based in {profile.location} — happy
          to work remote.
        </p>

        <div className="flex flex-wrap gap-6">
          {SOCIALS.map((s) => (
            <MagneticButton
              key={s.label}
              as="a"
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="inline-block text-sm text-bone-dim underline decoration-transparent underline-offset-4 transition-colors hover:text-bone hover:decoration-lime"
            >
              {s.label}
            </MagneticButton>
          ))}
        </div>
      </div>

      <div className="mt-20 flex flex-col items-start justify-between gap-4 text-xs text-bone-dim/60 md:flex-row md:items-center">
        <span>© {new Date().getFullYear()} Praful Srivastava</span>
        <span>Built with React, GSAP &amp; Lenis</span>
      </div>
    </section>
  );
}
