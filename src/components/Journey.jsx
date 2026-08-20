import RevealText from "./RevealText";
import { education, achievements, openTo } from "../data/resume";

export default function Journey() {
  return (
    <section id="journey" className="relative border-t border-bone/10 px-6 py-28 md:px-12 md:py-40">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <RevealText
            as="span"
            className="text-xs uppercase tracking-[0.2em] text-lime"
          >
            04 — Education &amp; Growth
          </RevealText>

          <div className="mt-8 rounded-2xl border border-bone/15 p-6">
            <p className="text-sm text-bone-dim">{education.period}</p>
            <h3 className="mt-3 font-display text-xl font-medium text-bone">
              {education.degree}
            </h3>
            <p className="mt-1 text-sm text-bone-dim">{education.school}</p>
            <p className="mt-4 text-xs leading-relaxed text-bone-dim">
              {education.interests}
            </p>
          </div>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-display text-lg font-medium text-bone">
            Achievements &amp; activity
          </h3>
          <ul className="mt-6 flex flex-col gap-4">
            {achievements.map((a) => (
              <li key={a} className="flex gap-3 text-sm text-bone-dim">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-lime" />
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-display text-lg font-medium text-bone">
            Open to
          </h3>
          <div className="mt-6 flex flex-wrap gap-2">
            {openTo.map((o) => (
              <span
                key={o}
                className="rounded-full border border-bone/15 px-3 py-1.5 text-xs text-bone-dim"
              >
                {o}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
