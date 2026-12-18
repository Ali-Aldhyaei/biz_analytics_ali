import { useRef, useState, type ComponentType, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, EyeOff, Maximize2, Play, X } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";
import { SectionLabel } from "@/components/portfolio/ui";

import jbLogo from "@/assets/jobbasket-logo.webp";
import jbPreview from "@/assets/jobbasket-current.webp";
import cfLogo from "@/assets/crypfish-icon.webp";
import cfPresenter from "@/assets/crypfish-presenter.webp";
import cfExecution from "@/assets/crypfish-execution-audit.webp";
import cfAgents from "@/assets/crypfish-agents-markets.webp";
import cfModels from "@/assets/crypfish-models-code.webp";

const ease = [0.2, 0.8, 0.2, 1] as const;

type Project = {
  id: string;
  index: string;
  label: string;
  logo: string;
  name: string;
  tagline: string;
  hook: string;
  metrics: [string, string][];
  intro: string;
  points: string[];
  skills: string[];
  image: { src: string; full: string; w: number; h: number; alt: string };
  workImages: { src: string; w: number; h: number; caption: string; alt: string }[];
  demo?: { src: string; poster: string };
  tint: string;
};

const projects = [
  {
    id: "jobbasket",
    index: "04.3",
    label: "Project",
    logo: jbLogo,
    name: "JobBasket",
    tagline: "AI Job-Screening App",
    hook: "An app that screens job posts and keeps only the ones worth applying to.",
    metrics: [["8,194+", "job records tested"], ["15+", "bugs I reported"], ["11", "job sources"]],
    intro:
      "A personal job-screening app I built with Google AI Studio from my own requirements. It pulls remote jobs from 8 automatic sources plus 3 on-demand sources, reads each posting, removes jobs that fail my eligibility rules (location, contract type, language, experience, scam checks), and shows the rest with a tailored pitch. It also tracks my applications and matches employer email replies to each job.",
    points: [
      "Defined the requirements and eligibility rules and directed an AI app builder through iterative prompts.",
      "Integrated 8 automatic job APIs and 3 on-demand sources, managing API keys, quotas, and spending limits.",
      "Designed a screening funnel and a 6-point fit checklist.",
      "Ran a 75-search data collection (8,194+ records) to stress-test the screening logic.",
      "Tested every version and reported 15+ defects, including wrong eligibility verdicts and mismatched counters.",
    ],
    skills: ["Prompt Engineering", "Quality Assurance Testing", "Google AI Studio", "REST APIs"],
    tint: "var(--tint-blue)",
    image: { src: jbPreview, full: jbPreview, w: 1920, h: 1338, alt: "JobBasket app screen" },
    workImages: [],
    demo: { src: "/media/JobBasket-demo.mp4", poster: jbPreview },
  },
  {
    id: "crypfish",
    index: "04.4",
    label: "Project",
    logo: cfLogo,
    name: "Crypfish",
    tagline: "AI Trading System",
    hook: "A trading bot that runs 24/7, with three AI models checking every trade.",
    metrics: [["24/7", "always running"], ["3", "AI models"], ["2:1", "reward to risk"]],
    intro:
      "An AI-assisted crypto trading pipeline running 24/7 on a cloud server, built with AI-written code from my specifications.",
    points: [
      "Designed the strategy: 1-day trend filter (50-EMA), 4-hour support mapping, and 15-minute breakout triggers.",
      "Set up and secured an Ubuntu server on Linode (Frankfurt) with systemd, tmux, and protected credentials; managed the code on GitHub.",
      "Installed, configured, and ran three AI models: Kronos (price forecasting), FinBERT (news sentiment), and Gemini (risk auditor).",
      "Defined order-book rules using live Level 2 data and set risk rules: 30% cash reserve, a 3-minute circuit breaker, and 2:1 bracket orders.",
      "Connected a Telegram bot for trade alerts and post-trade reviews.",
    ],
    skills: ["Telegram", "Git", "Linux", "GitHub", "REST APIs"],
    tint: "var(--tint-blue)",
    image: { src: cfPresenter, full: cfPresenter, w: 1000, h: 545, alt: "Crypfish presentation" },
    workImages: [
      { src: cfExecution, w: 1736, h: 1140, caption: "Execution & risk audit", alt: "Crypfish terminal showing execution checks, order allocation and bracket order risk rules" },
      { src: cfAgents, w: 1920, h: 995, caption: "Agents & market monitoring", alt: "Crypfish terminal showing AI agents, market order books and risk constraints" },
      { src: cfModels, w: 1730, h: 1440, caption: "Models & code", alt: "Crypfish terminal showing model configuration and a market microstructure code excerpt" },
    ],
  },
] satisfies [Project, Project];

/** Small flip-through booklet of work screenshots: one page at a time, turned from the spine. */
function WorkBook({ pages }: { pages: Project["workImages"] }) {
  const [at, setAt] = useState(0);
  const [dir, setDir] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const enlargeButton = useRef<HTMLButtonElement>(null);
  const still = useReducedMotion();
  const page = pages[at];
  if (!page) return null;
  const go = (next: number) => {
    setDir(next > at ? 1 : -1);
    setAt(next);
  };
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="grid gap-4">
        <ol aria-label="Booklet pages" className="grid grid-cols-3 gap-2">
          {pages.map((pg, i) => (
            <li key={pg.src} className="shrink-0">
              <button
                type="button"
                aria-current={i === at ? "page" : undefined}
                onClick={() => go(i)}
                className={`flex min-h-11 w-full flex-col items-start gap-1 rounded-lg border px-2 py-2 text-left text-xs transition-colors ${i === at ? "border-accent/60 text-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}
              >
                <span className="font-mono text-[10px] tracking-[0.18em] text-accent">0{i + 1}</span>
                <span className="leading-tight">{pg.caption}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="min-w-0">
          <button ref={enlargeButton} type="button" aria-label="Enlarge Crypfish page" onClick={() => setExpanded(true)} className="group relative block w-full overflow-hidden rounded-xl border border-border bg-background text-left focus-visible:outline-2 focus-visible:outline-ring [perspective:1400px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={page.src}
                initial={still ? { opacity: 0 } : { opacity: 0, rotateY: dir * 55 }}
                animate={still ? { opacity: 1 } : { opacity: 1, rotateY: 0 }}
                exit={still ? { opacity: 0 } : { opacity: 0, rotateY: dir * -55 }}
                transition={{ duration: 0.32, ease }}
                style={{ transformOrigin: "left center" }}
                className="flex aspect-[3/2] items-center justify-center"
              >
                <img src={page.src} width={page.w} height={page.h} loading="lazy" decoding="async" alt={page.alt} className="max-h-full w-full object-contain" />
              </motion.figure>
            </AnimatePresence>
            <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full border border-border bg-background/90 px-3 py-2 text-xs text-foreground transition-colors group-hover:border-accent"><Maximize2 className="h-3.5 w-3.5" /> Enlarge</span>
          </button>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Page {at + 1} of {pages.length}</span>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous page" disabled={at === 0} onClick={() => go(at - 1)} className="btn btn-outline h-11 w-11 p-0 disabled:opacity-40"><ArrowLeft className="h-4 w-4" /></button>
              <button type="button" aria-label="Next page" disabled={at === pages.length - 1} onClick={() => go(at + 1)} className="btn btn-outline h-11 w-11 p-0 disabled:opacity-40"><ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </div>
      <p className="mt-5 flex gap-3 border-l border-accent/50 pl-4 text-xs leading-relaxed text-muted-foreground">
        <EyeOff className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
        <span>
          Parts of these screens are blurred on purpose. Hidden: the exact trading rules and thresholds, the source code, and server details — to protect the strategy from being copied and to keep the live system secure.
        </span>
      </p>
      <Dialog.Root open={expanded} onOpenChange={setExpanded}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/85" />
          <Dialog.Content onCloseAutoFocus={(event) => { event.preventDefault(); enlargeButton.current?.focus(); }} className="work-viewer fixed left-1/2 top-1/2 z-[101] grid max-h-[94dvh] w-[94vw] max-w-6xl -translate-x-1/2 -translate-y-1/2 gap-4 overflow-y-auto rounded-2xl border border-border bg-background p-4 text-foreground sm:p-6">
            <div className="flex items-center justify-between gap-4">
              <Dialog.Title className="text-sm font-semibold">Crypfish · {page.caption}</Dialog.Title>
              <Dialog.Close aria-label="Close image viewer" className="btn btn-outline h-11 w-11 shrink-0 p-0"><X className="h-4 w-4" /></Dialog.Close>
            </div>
            <img src={page.src} width={page.w} height={page.h} alt={page.alt} className="max-h-[65dvh] w-full object-contain" />
            <div className="flex items-center justify-between gap-3">
              <button type="button" aria-label="Previous enlarged page" disabled={at === 0} onClick={() => go(at - 1)} className="btn btn-outline h-11 w-11 p-0 disabled:opacity-40"><ArrowLeft className="h-4 w-4" /></button>
              <span className="text-xs text-muted-foreground">Page {at + 1} of {pages.length}</span>
              <button type="button" aria-label="Next enlarged page" disabled={at === pages.length - 1} onClick={() => go(at + 1)} className="btn btn-outline h-11 w-11 p-0 disabled:opacity-40"><ArrowRight className="h-4 w-4" /></button>
            </div>
            <Dialog.Description className="text-xs leading-relaxed text-muted-foreground">Trading rules and thresholds, source code and server details are blurred to protect the strategy and live system.</Dialog.Description>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

function ProjectVideo({ demo }: { demo: NonNullable<Project["demo"]> }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);
  const play = async () => {
    try {
      await video.current?.play();
      setError(false);
    } catch {
      setError(true);
    }
  };
  return (
    <figure>
      <figcaption className="mb-3 flex items-center justify-between gap-3 text-sm font-medium text-foreground">
        JobBasket demo
        <button type="button" aria-label="Expand JobBasket video" onClick={() => { void video.current?.requestFullscreen().catch(() => setError(true)); }} className="btn btn-outline h-11 w-11 p-0"><Maximize2 className="h-4 w-4" /></button>
      </figcaption>
      <div className="group relative overflow-hidden rounded-xl border border-border bg-background">
        <video ref={video} aria-label="JobBasket demo" controls={started} onPlay={() => setStarted(true)} onEnded={() => setStarted(false)} playsInline preload="none" poster={demo.poster} width={1440} height={980} className="aspect-[160/109] w-full">
          <source src={demo.src} type="video/mp4" />
          Your browser does not support video playback.
        </video>
        {!started && <button type="button" aria-label="Play JobBasket demo" onClick={() => { void play(); }} className="absolute inset-0 grid place-items-center focus-visible:outline-2 focus-visible:outline-ring">
          <span className="btn btn-outline h-16 w-16 border-accent/60 bg-background/85 p-0 text-foreground backdrop-blur-sm transition-[transform,box-shadow,border-color] group-hover:scale-105 group-hover:border-accent"><Play className="ml-1 h-6 w-6" fill="currentColor" /></span>
        </button>}
      </div>
      {error && <p role="status" className="mt-3 text-xs text-muted-foreground">Playback or fullscreen could not start. Try the play button again or use the video controls.</p>}
    </figure>
  );
}

/** A dashboard shown as a card in the same shelf; its live embed opens in the details area. */
export type DashCard = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  image?: string;
  panel: ReactNode;
};
type Card = { kind: "project"; p: Project } | { kind: "dash"; d: DashCard };
const cardId = (c: Card) => (c.kind === "project" ? c.p.id : c.d.id);

/** Horizontal tile (reference style): rounded thumbnail left, name + tagline + round arrow right. */
function ProjectCard({ c, open, onToggle, delay = 0 }: { c: Card; open: boolean; onToggle: () => void; delay?: number }) {
  const id = cardId(c);
  const name = c.kind === "project" ? c.p.name : c.d.name;
  const tagline = c.kind === "project" ? c.p.tagline : c.d.tagline;
  const img = c.kind === "project" ? c.p.image.src : c.d.image;
  return (
    <div id={id} className="card-float w-[min(85vw,420px)] shrink-0 snap-start scroll-mt-28" style={{ animationDelay: `-${delay}s` }}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-details`}
        aria-label={`${name} — ${tagline}. ${open ? "Hide" : "Show"} details`}
        onClick={onToggle}
        className={`project-card group grid w-full grid-cols-[42%_minmax(0,1fr)_auto] items-center gap-4 rounded-[1.25rem] border bg-card/60 p-3 text-left transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${open ? "border-accent/60" : "border-border"}`}
      >
        <div className="aspect-[16/10] overflow-hidden rounded-[0.85rem] bg-background">
          {img ? (
            <img src={img} loading="lazy" decoding="async" alt="" className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]" />
          ) : c.kind === "dash" ? (
            <div className="grid h-full place-items-center"><c.d.icon className="h-8 w-8 text-accent" /></div>
          ) : null}
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-foreground">{name}</h3>
          <p className="mt-1 truncate text-sm text-muted-foreground">{tagline}</p>
        </div>
        <span aria-hidden className={`mr-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground ${open ? "border-accent bg-accent text-accent-foreground" : "border-foreground/30 text-foreground"}`}>
          <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
        </span>
      </button>
    </div>
  );
}

function Details({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <motion.div
      key={p.id}
      id={`${p.id}-details`}
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: "auto", opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.45, ease }}
      className="overflow-hidden"
    >
      <div className="mt-6 grid items-start gap-8 rounded-[1.25rem] border border-border bg-card p-6 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-10">
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{p.index} · {p.tagline}</div>
          <h3 className="mt-2 type-card">{p.name}</h3>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-foreground">{p.hook}</p>
          <dl className="mt-6 grid max-w-xl grid-cols-3 gap-4 border-y border-border py-4">
            {p.metrics.map(([n, l]) => (
              <div key={l} className="min-w-0">
                <dt className="font-display text-xl font-semibold text-foreground">{n}</dt>
                <dd className="mt-0.5 text-xs leading-tight text-muted-foreground">{l}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">{p.intro}</p>
          <ul className="mt-6 max-w-3xl space-y-3">
            {p.points.map((pt) => (
              <li key={pt} className="border-l border-accent/50 pl-4 text-sm leading-relaxed text-muted-foreground">{pt}</li>
            ))}
          </ul>
          <div className="mt-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Skills used</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.skills.map((s) => (
                <span key={s} className="rounded-full border border-border px-3 py-1 text-xs text-foreground">{s}</span>
              ))}
            </div>
          </div>
          <button type="button" onClick={onClose} className="btn btn-outline mt-6 px-5 py-2.5 text-sm">
            Close details <X className="h-4 w-4" />
          </button>
        </div>
        <div className="min-w-0 space-y-8">
          {p.workImages.length > 0 && <WorkBook pages={p.workImages} />}
          {p.demo && <ProjectVideo demo={p.demo} />}
        </div>
      </div>
    </motion.div>
  );
}

function DashDetails({ d, onClose }: { d: DashCard; onClose: () => void }) {
  return (
    <motion.div key={d.id} id={`${d.id}-details`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
      <div className="mt-6 rounded-[1.25rem] border border-border bg-card p-6 sm:p-10">
        <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
          <div className="min-w-0 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">{d.index} · {d.tagline}</div>
          <button type="button" onClick={onClose} className="btn btn-outline px-4 py-2 text-sm">
            Close <X className="h-4 w-4" />
          </button>
        </div>
        {d.panel}
      </div>
    </motion.div>
  );
}

export function Projects({ dashboards = [] }: { dashboards?: DashCard[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const cards: Card[] = [...dashboards.map((d) => ({ kind: "dash", d }) as const), ...projects.map((p) => ({ kind: "project", p }) as const)];
  const current = cards.find((c) => cardId(c) === open);
  const glide = (dir: number) => track.current?.scrollBy({ left: dir * 440, behavior: "smooth" });
  return (
    <section id="projects" style={{ ["--tint" as string]: "var(--tint-blue)" }} className="isolate mx-auto max-w-[1600px] scroll-mt-28 px-4 pb-8 pt-16 sm:px-6 2xl:px-16">
      <div className="grid items-end gap-6 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <SectionLabel index="04">Projects</SectionLabel>
          <h2 className="type-section">
            Things I <span className="text-accent">built</span>
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">Apps and live dashboards, each one tested by me</p>
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous projects" onClick={() => glide(-1)} className="btn btn-outline h-11 w-11 p-0"><ArrowLeft className="h-4 w-4" /></button>
          <button type="button" aria-label="Next projects" onClick={() => glide(1)} className="btn btn-outline h-11 w-11 p-0"><ArrowRight className="h-4 w-4" /></button>
        </div>
      </div>
      <div ref={track} className="-mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-4 px-4 pb-4 pt-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
        {cards.map((c, i) => (
          <ProjectCard key={cardId(c)} delay={[0, 1.8, 0.9, 2.6][i % 4] ?? 0} c={c} open={open === cardId(c)} onToggle={() => setOpen((o) => (o === cardId(c) ? null : cardId(c)))} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        {current && (current.kind === "project" ? <Details p={current.p} onClose={() => setOpen(null)} /> : <DashDetails d={current.d} onClose={() => setOpen(null)} />)}
      </AnimatePresence>
    </section>
  );
}
