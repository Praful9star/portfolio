import RevealText from "./RevealText";
import Marquee from "./Marquee";
import { skills, marqueeSkills } from "../data/resume";

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-bone/10 py-28 md:py-40">
      <div className="px-6 md:px-12">
        <RevealText
          as="span"
          className="text-xs uppercase tracking-[0.2em] text-lime"
        >
          03 — Skills &amp; Tools
        </RevealText>
      </div>

      <div className="my-14">
        <Marquee items={marqueeSkills} />
      </div>

      <div className="grid gap-x-12 gap-y-10 px-6 md:grid-cols-3 md:px-12">
        {skills.map((group) => (
          <div key={group.group} className="border-t border-bone/10 pt-6">
            <h3 className="font-display text-lg font-medium text-bone">
              {group.group}
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {group.items.map((item) => (
                <li key={item} className="text-sm text-bone-dim">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
