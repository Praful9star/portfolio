import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

/**
 * Wraps children in a masked line and animates it up into view
 * either immediately (delay-based) or on scroll into viewport.
 */
export default function RevealText({
  children,
  as = "div",
  className = "",
  delay = 0,
  scroll = true,
  ...props
}) {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);
  const Tag = as;

  useEffect(() => {
    const inner = innerRef.current;
    gsap.set(inner, { yPercent: 110 });

    const anim = () =>
      gsap.to(inner, {
        yPercent: 0,
        duration: 1,
        delay,
        ease: "power4.out",
      });

    if (scroll) {
      const st = ScrollTrigger.create({
        trigger: wrapRef.current,
        start: "top 85%",
        once: true,
        onEnter: anim,
      });
      return () => st.kill();
    } else {
      anim();
    }
  }, [delay, scroll]);

  return (
    <Tag ref={wrapRef} className={`reveal-line ${className}`} {...props}>
      <span ref={innerRef} className="block will-change-transform">
        {children}
      </span>
    </Tag>
  );
}
