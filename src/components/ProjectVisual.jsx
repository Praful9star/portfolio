import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

function CureCheckArt() {
  return (
    <>
      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/10 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2">
        <div className="h-full w-full animate-spin-slow rounded-full border border-dashed border-lime/30" />
      </div>
      <svg
        viewBox="0 0 280 280"
        className="relative h-full w-full"
        fill="none"
      >
        <path
          className="curecheck-path"
          d="M20 140 H90 L110 90 L140 190 L165 60 L185 140 H260"
          stroke="var(--color-lime)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      </svg>
    </>
  );
}

function AetherArt() {
  const dots = Array.from({ length: 34 }).map((_, i) => {
    const seed = i * 137.5;
    const x = ((seed * 1.9) % 100).toFixed(1);
    const y = ((seed * 3.7) % 100).toFixed(1);
    const size = 1 + ((i * 7) % 3);
    return { x, y, size, key: i };
  });

  return (
    <>
      {dots.map((d) => (
        <span
          key={d.key}
          className="absolute rounded-full bg-bone/70"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.size,
            height: d.size,
            opacity: 0.35 + (d.size / 4) * 0.4,
          }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2">
        <div className="h-full w-full animate-spin-slower rounded-full [background:radial-gradient(circle_at_35%_30%,#f3f1ea,#d7ff3f_45%,#0a0a0b_75%)] shadow-[0_0_60px_10px_rgba(215,255,63,0.25)]" />
      </div>
      <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full border border-bone/15" />
      <div className="absolute left-1/2 top-1/2 h-52 w-16 -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full border border-lime/30" />
    </>
  );
}

function AgentArt() {
  const nodes = [
    { x: 40, y: 40 },
    { x: 140, y: 25 },
    { x: 235, y: 60 },
    { x: 55, y: 150 },
    { x: 150, y: 140 },
    { x: 230, y: 175 },
    { x: 130, y: 235 },
  ];
  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 4],
    [2, 5],
    [3, 4],
    [4, 5],
    [3, 6],
    [4, 6],
  ];

  return (
    <svg viewBox="0 0 280 280" className="relative h-full w-full" fill="none">
      {edges.map(([a, b], i) => (
        <line
          key={i}
          className="agent-edge"
          x1={nodes[a].x}
          y1={nodes[a].y}
          x2={nodes[b].x}
          y2={nodes[b].y}
          stroke="var(--color-bone-dim)"
          strokeWidth="1"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
        />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          className="agent-node"
          cx={n.x}
          cy={n.y}
          r={i === 4 ? 7 : 4.5}
          fill={i === 4 ? "var(--color-lime)" : "var(--color-bone)"}
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </svg>
  );
}

const ART = {
  curecheck: CureCheckArt,
  aether: AetherArt,
  agent: AgentArt,
};

export default function ProjectVisual({ variant, index }) {
  const panelRef = useRef(null);
  const maskRef = useRef(null);
  const innerRef = useRef(null);
  const Art = ART[variant];

  useEffect(() => {
    const panel = panelRef.current;
    const mask = maskRef.current;

    const st = ScrollTrigger.create({
      trigger: panel,
      start: "top 80%",
      once: true,
      onEnter: () => {
        gsap.to(mask, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1,
          ease: "power4.out",
        });
        gsap.to(panel.querySelectorAll(".curecheck-path"), {
          strokeDashoffset: 0,
          duration: 1.4,
          delay: 0.3,
          ease: "power2.out",
        });
        gsap.to(panel.querySelectorAll(".agent-edge"), {
          strokeDashoffset: 0,
          duration: 1,
          delay: 0.2,
          stagger: 0.08,
          ease: "power2.out",
        });
      },
    });

    return () => st.kill();
  }, []);

  useEffect(() => {
    const panel = panelRef.current;
    const inner = innerRef.current;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const rotateX = gsap.quickTo(inner, "rotateX", {
      duration: 0.5,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(inner, "rotateY", {
      duration: 0.5,
      ease: "power3.out",
    });

    const onMove = (e) => {
      const rect = panel.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rotateY(px * 10);
      rotateX(-py * 10);
    };
    const onLeave = () => {
      rotateX(0);
      rotateY(0);
    };

    panel.addEventListener("mousemove", onMove);
    panel.addEventListener("mouseleave", onLeave);
    return () => {
      panel.removeEventListener("mousemove", onMove);
      panel.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={panelRef}
      className="relative aspect-[4/3] w-full [perspective:1000px] md:aspect-square"
    >
      <div
        ref={maskRef}
        className="h-full w-full overflow-hidden rounded-2xl border border-bone/10 bg-panel"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <div
          ref={innerRef}
          className="relative flex h-full w-full items-center justify-center p-10 [transform-style:preserve-3d]"
        >
          <Art />
        </div>
      </div>
      <span className="absolute -bottom-3 -left-3 font-display text-xs uppercase tracking-[0.2em] text-bone-dim/60">
        Fig. {index}
      </span>
    </div>
  );
}
