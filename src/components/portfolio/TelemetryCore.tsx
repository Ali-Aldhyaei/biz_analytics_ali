import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/** Machined obsidian module in the hero: tilts toward the cursor, shows live status. */
export function TelemetryCore({ logo, portrait }: { logo: string; portrait: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });
  const rotateX = useTransform(sy, [0, 1], [9, -9]);
  const rotateY = useTransform(sx, [0, 1], [-12, 12]);
  const shineX = useTransform(sx, [0, 1], ["0%", "100%"]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1400);
    return () => window.clearInterval(id);
  }, []);

  const rows: [string, string][] = [
    ["Status", "Open to work"],
    ["QA audits", "17+ delivered"],
    ["Bugs found", "15+"],
    ["Team led", "15+"],
  ];

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - r.left) / r.width);
        y.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        x.set(0.5);
        y.set(0.5);
      }}
      className="relative mx-auto aspect-square w-full max-w-md [perspective:1100px] 2xl:max-w-xl"
    >
      <motion.div style={{ rotateX, rotateY }} className="relative h-full w-full [transform-style:preserve-3d]">
        {/* rear plate for depth */}
        <div className="chamfer absolute inset-0 translate-x-3 translate-y-3 bg-black/60" />
        {/* steel rim */}
        <div className="chamfer absolute inset-0 bg-[image:var(--gradient-neon)] p-[2px]">
          <div className="chamfer brushed relative h-full w-full overflow-hidden">
            <motion.div
              aria-hidden
              style={{ left: shineX }}
              className="pointer-events-none absolute -top-1/4 h-[150%] w-1/3 -translate-x-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent"
            />
            {/* bus lines */}
            <svg aria-hidden className="absolute inset-0 h-full w-full text-foreground/10" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 22 H30 L36 28 H64 L70 22 H100" stroke="currentColor" fill="none" strokeWidth="0.3" />
              <path d="M0 78 H26 L32 72 H68 L74 78 H100" stroke="currentColor" fill="none" strokeWidth="0.3" />
              <path d="M22 0 V30 M78 0 V30 M22 100 V70 M78 100 V70" stroke="currentColor" strokeWidth="0.3" />
            </svg>
            {/* header readout */}
            <div className="absolute inset-x-6 top-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-accent animate-pulse-dot" /> Ali · Online
              </span>
              <span>{String(tick % 1000).padStart(3, "0")}</span>
            </div>
            {/* center plate */}
            <div className="absolute left-[8%] top-[16%] w-[30%]">
              <div className="chamfer bg-[image:var(--gradient-neon)] p-px">
                <div className="chamfer aspect-[3/4] overflow-hidden bg-background">
                  <img src={logo} alt="Ali Aldhyaei CV preview" className="h-full w-full object-cover object-top" />
                </div>
              </div>
            </div>
            {/* readouts */}
            <dl className="absolute bottom-5 left-[46%] right-6 grid gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.15em]">
              {rows.map(([k, v], i) => (
                <div key={k} className="flex justify-between gap-2 border-t border-border pt-1.5">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className={i === tick % rows.length ? "text-accent" : "text-foreground"}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        {/* operator id plate */}
        <div className="chamfer absolute -bottom-6 -left-4 w-32 bg-[image:var(--gradient-neon)] p-px sm:-left-10 sm:w-40 [transform:translateZ(40px)]">
          <div className="chamfer bg-background p-1.5">
            <img src={portrait} alt="Ali Aldhyaei portrait" className="chamfer aspect-[4/5] w-full object-cover object-[50%_25%] grayscale-[35%]" />
            <div className="px-1 pt-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">Ali Aldhyaei</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/** Short, plain label per section id. */
const readouts: Record<string, string> = {
  top: "Welcome",
  cv: "About me",
  stack: "Skills & certificates",
  experience: "AYN AI",
  projects: "My projects",
  jobbasket: "JobBasket app",
  crypfish: "Crypfish bot",
  crypters: "Crypters Desert",
  dashboards: "Live dashboards",
  contact: "Contact",
};

/** Light colour per section id: [top light, under-glow]. */
const scenes: Record<string, [string, string]> = {
  top: ["--tint-blue", "--tint-blue"],
  experience: ["--tint-white", "--tint-white"],
  projects: ["--tint-blue", "--tint-blue"],
  jobbasket: ["--tint-blue", "--tint-blue"],
  crypfish: ["--tint-blue", "--tint-blue"],
  crypters: ["--tint-white", "--tint-white"],
  dashboards: ["--tint-white", "--tint-white"],
  stack: ["--tint-blue", "--tint-blue"],
  cv: ["--tint-white", "--tint-white"],
};

/** Small fixed readout that follows the visitor and names the section on screen. */
export function TelemetryDock() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const els = Object.keys(readouts)
      .map((id) => document.getElementById(id))
      .filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          setActive(e.target.id);
          const sc = scenes[e.target.id];
          if (sc) {
            const root = document.documentElement.style;
            root.setProperty("--scene", `var(${sc[0]})`);
            root.setProperty("--under", `var(${sc[1]})`);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  if (!readouts[active]) return null;
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 md:bottom-5 md:right-5">
      <div className="chamfer bg-[image:var(--gradient-neon)] p-px">
        <div className="chamfer flex items-center gap-2 bg-background/95 px-3 py-2 text-xs md:gap-3 md:px-4 md:py-2.5 md:text-sm">
          <span className="h-2 w-2" style={{ background: "var(--accent)" }} />
          <motion.span key={active} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-foreground">
            {readouts[active] ?? ""}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
