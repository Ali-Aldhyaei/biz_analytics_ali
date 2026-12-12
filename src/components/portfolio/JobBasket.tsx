import { useRef, useState, type ComponentType, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { SectionLabel } from "@/components/portfolio/ui";

import jbLogo from "@/assets/jobbasket-logo.webp";
import jbPreview from "@/assets/jobbasket-preview.webp";
import jbFull from "@/assets/jobbasket-full.webp";
import cfLogo from "@/assets/crypfish-icon.webp";
import cfPresenter from "@/assets/crypfish-presenter.webp";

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
    image: { src: jbPreview, full: jbFull, w: 900, h: 626, alt: "JobBasket app screen" },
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
  },
] satisfies [Project, Project];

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
      <div className="mt-6 grid gap-10 rounded-[1.25rem] border border-border bg-card p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div>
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
        </div>
        <div className="flex flex-col gap-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Skills used</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.skills.map((s) => (
                <span key={s} className="rounded-full border border-border px-3 py-1 text-xs text-foreground">{s}</span>
              ))}
            </div>
          </div>
          <button type="button" onClick={onClose} className="btn btn-outline self-start px-5 py-2.5 text-sm">
            Close details <X className="h-4 w-4" />
          </button>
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
