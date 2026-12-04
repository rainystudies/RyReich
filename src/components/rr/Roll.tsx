import { useEffect, useRef, useState, type CSSProperties } from "react";

/** Film roll heading. It unrolls into view the first time it is scrolled to. */
export function Roll({ words, id }: { words: string[]; id: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [phase, setPhase] = useState<"ssr" | "pre" | "in">("ssr");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      setPhase("in");
      return;
    }
    const target = el.parentElement ?? el;
    const r = target.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) {
      setPhase("in");
      return;
    }
    setPhase("pre");
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setPhase("in");
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);
  return (
    <h2 ref={ref} className={"roll roll-" + phase} id={id} aria-label={words.join(" ")}>
      <span className="fr empty" aria-hidden="true" />
      {words.map((w, i) => (
        <span className="fr" key={w} aria-hidden="true" style={{ "--i": i } as CSSProperties}>
          {w}
        </span>
      ))}
      <span className="fr empty" aria-hidden="true" />
    </h2>
  );
}
