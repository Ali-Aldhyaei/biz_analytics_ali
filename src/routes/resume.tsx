import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowLeft, Download } from "lucide-react";
import { ResumeDocument, resumeDownload } from "@/components/portfolio/ResumeDocument";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume · Ali Aldhyaei" },
      { name: "description", content: "Ali Aldhyaei’s resume: product operations, QA testing, reporting and community leadership." },
      { property: "og:title", content: "Resume · Ali Aldhyaei" },
      { property: "og:description", content: "Experience, skills and projects in product operations, QA testing and business reporting." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="resume-page min-h-screen">
      <header className="resume-surface sticky top-0 z-10 border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link to="/" className="btn btn-outline px-4 py-2 text-sm">
            <ArrowLeft className="h-4 w-4" /> Back to site
          </Link>
          <span className="hidden font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground sm:block">Ali Aldhyaei · Resume</span>
          <a href={resumeDownload.href} download={resumeDownload.filename} className="btn btn-solid px-3 py-2 text-xs sm:px-4 sm:text-sm">
            <Download className="h-4 w-4" /> Download Resume
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-6 sm:py-10">
        <ResumeDocument />
        <p className="mt-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Ali Aldhyaei</p>
      </main>
    </div>
  );
}
