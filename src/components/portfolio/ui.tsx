import { useEffect, useId, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

/** A figure that counts up the first time it scrolls into view; words are shown as they are. */
function LiveNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    const match = /^(\d+)(.*)$/.exec(value);
    const digits = match?.[1];
    if (!el || !digits) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Already on screen when the page loads: leave the real figure alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    const target = Number(digits);
    const suffix = match?.[2] ?? "";
    let frame = 0;
    el.textContent = `0${suffix}`;
    const seen = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        seen.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1100);
          el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
  }, [value]);
  return <span ref={ref} className="tabular-nums">{value}</span>;
}

/** Short hook numbers shown before the details. */
export function Metrics({ items }: { items: [string, string][] }) {
  return (
    <div
      className="relative isolate mt-6 grid max-w-2xl grid-cols-1 px-6 py-4 sm:grid-cols-3 sm:px-8 sm:py-6"
    >
      {/* A single white plate: only its outer ends fade, never the text or dividers. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: "var(--card)",
          borderBlock: "1px solid var(--border)",
          maskImage: "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent)",
        }}
      />
      {items.map(([n, l], i) => (
        <div key={l} className={`grid min-w-0 grid-cols-[5rem_minmax(0,1fr)] items-center gap-3 px-2 py-4 sm:block sm:px-5 sm:py-1 ${i ? "border-t border-border sm:border-t-0 sm:border-l" : ""}`}>
          <div className="font-display text-2xl font-semibold text-foreground sm:text-3xl"><LiveNumber value={n} /></div>
          <div className="text-sm leading-relaxed text-muted-foreground sm:mt-2">{l}</div>
        </div>
      ))}
    </div>
  );
}

/** Hides the full details until the visitor asks for them. */
export function ReadMore({ children, label = "Read the full story" }: { children: ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="mt-6">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="btn btn-solid group px-7 py-4 text-base"
      >
        {open ? "Show less" : label}
        <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span style={{ color: "var(--tint, var(--accent))" }}>{index}</span>
      <span className="h-px w-10 bg-border" />
      {children}
    </div>
  );
}

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * 0.25;
    const y = (e.clientY - r.top - r.height / 2) * 0.35;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`inline-block transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] ${className}`}
    >
      {children}
    </div>
  );
}

export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 14}deg) rotateY(${(px - 0.5) * 14}deg) translateY(-6px)`;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={leave}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}

export function LogoBadge({ src, alt, size = "md" }: { src: string; alt: string; size?: "md" | "lg" | "xl" }) {
  const box = size === "xl" ? "h-24 w-24" : size === "lg" ? "h-16 w-16" : "h-12 w-12";
  return (
    <span className={`grid ${box} shrink-0 place-items-center overflow-hidden rounded-xl`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-contain" />
    </span>
  );
}
