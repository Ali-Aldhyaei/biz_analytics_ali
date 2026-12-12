import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Download } from "lucide-react";
import cvSrc from "@/assets/ali-cv.webp";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: "CV · Ali Aldhyaei" },
      { name: "description", content: "Ali Aldhyaei's CV — Product Operations & QA." },
    ],
  }),
  component: CvPage,
});

function CvPage() {
  return (
    <div data-band="dark" className="relative min-h-screen overflow-hidden !py-0 text-foreground">
      {/* soft blue light + fine grid so the sides feel designed, not empty */}
      <div aria-hidden className="pointer-events-none fixed inset-0">
        <div className="absolute -left-40 top-20 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,oklch(0.55_0.2_255/30%),transparent_65%)]" />
        <div className="absolute -right-40 bottom-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,oklch(0.55_0.2_255/22%),transparent_65%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(oklch(1_0_0)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>
      <header className="sticky top-0 z-10 border-b border-border bg-[oklch(0.13_0.015_255/80%)] backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link to="/" className="btn btn-outline px-4 py-2 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back to site
          </Link>
          <span className="hidden font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">Ali Aldhyaei · CV</span>
          <a href="/media/Ali-Aldhyaei-CV.pdf" download="Ali-Aldhyaei-CV.pdf" className="btn btn-solid px-4 py-2 text-sm">
            <Download className="h-4 w-4" /> Download PDF
          </a>
        </div>
      </header>
      <main className="relative mx-auto max-w-3xl px-4 py-10 sm:py-16">
        <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-accent" /> Product Operations &amp; QA
          <span className="h-px flex-1 bg-border" />
        </div>
        <img
          src={cvSrc}
          alt="Ali Aldhyaei CV"
          width={1514}
          height={3840}
          decoding="async"
          className="block h-auto w-full rounded-2xl border border-border shadow-[0_40px_120px_-40px_oklch(0.55_0.2_255/55%)]"
        />
        <p className="mt-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Ali Aldhyaei</p>
      </main>
    </div>
  );
}
