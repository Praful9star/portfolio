import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const overlayRef = useRef(null);
  const barRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      gsap.set(overlayRef.current, { display: "none" });
      return;
    }

    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => {
        document.body.style.overflow = "";
        gsap.set(overlayRef.current, { display: "none" });
      },
    });

    tl.set(barRef.current, { scaleX: 0 })
      .to(labelRef.current, { opacity: 1, duration: 0.35 })
      .to(barRef.current, { scaleX: 1, duration: 0.6, ease: "power2.inOut" })
      .to(labelRef.current, { opacity: 0, duration: 0.25 }, ">-0.1")
      .to(overlayRef.current, {
        yPercent: -100,
        duration: 0.7,
        ease: "power4.inOut",
      });

    return () => tl.kill();
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-4 bg-ink"
    >
      <span
        ref={labelRef}
        className="font-display text-sm uppercase tracking-[0.3em] text-bone-dim opacity-0"
      >
        Praful Srivastava
      </span>
      <div className="h-px w-40 overflow-hidden bg-bone/15">
        <div ref={barRef} className="h-full w-full origin-left bg-lime" />
      </div>
    </div>
  );
}
