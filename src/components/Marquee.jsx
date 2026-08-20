export default function Marquee({ items, className = "" }) {
  const track = [...items, ...items];
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 gap-10">
            {track.map((item, i) => (
              <span
                key={`${copy}-${i}`}
                className="font-display text-[clamp(2rem,6vw,4.5rem)] font-semibold uppercase tracking-tight text-transparent [-webkit-text-stroke:1px_var(--color-bone-dim)]"
              >
                {item}
                <span className="mx-8 text-lime">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
