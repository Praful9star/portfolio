import RevealText from "./RevealText";
import { profile, focus } from "../data/resume";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28 md:px-12 md:py-40">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <RevealText
            as="span"
            className="text-xs uppercase tracking-[0.2em] text-lime"
          >
            01 — About
          </RevealText>
        </div>

        <div className="md:col-span-8">
          <RevealText
            as="h2"
            className="font-display text-[7vw] font-medium leading-[1.15] text-bone md:text-[2.75rem]"
          >
            {profile.summary}
          </RevealText>

          <div className="mt-14 flex flex-wrap gap-3">
            {focus.map((f) => (
              <span
                key={f}
                className="rounded-full border border-bone/15 px-4 py-2 text-sm text-bone-dim"
              >
                {f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
