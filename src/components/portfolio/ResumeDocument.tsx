// The preview page downloads the original supplied white resume PDF.
export const resumeDownload = { href: "/media/Ali-Aldhyaei-Resume.pdf", filename: "Ali-Aldhyaei-Resume.pdf" };

const facts = [["550+", "Community members"], ["15+", "Team members led"], ["100+", "Member inquiries resolved"], ["12", "Discord bots configured"], ["17+", "QA audits written"], ["15+", "Defects reported"], ["8,194+", "Records collected for testing"], ["5", "Certifications"]];
const skills = [
  ["QA & testing", "AI Product QA Testing · Written QA Audits · User-Flow & Logic Auditing · AI Output Review · Prompt Engineering · Requirements Definition"],
  ["Product operations", "Workflow Management · UI/UX Mockups · Cloud Server Setup · API Quota Management · AI-Assisted Prototyping (Google AI Studio)"],
  ["Community & support", "Community Management · Social Media Management · Customer Support · Moderation & Ticketing · Team Leadership · Fully Bilingual (EN/AR)"],
  ["Data & tools", "Power BI · Tableau · Excel · SQL (basic) · Dashboard Design · Data Visualization · Google AI Studio · Git & GitHub"],
];
const certifications = [
  ["Google Data Analytics Professional Certificate", "Google"],
  ["Microsoft Power BI Data Analyst Professional Certificate", "Microsoft"],
  ["Google Project Management Professional Certificate", "Google"],
  ["Excel Skills for Business Specialization", "Macquarie University"],
  ["Prompt Engineering Specialization", "Vanderbilt University"],
];
const roles = [
  {
    year: "2026", title: "Product Operations & QA Specialist", company: "AYN AI", period: "Contract · Remote · 2026",
    points: [
      "Test an AI career platform end to end by hand (features, logic, user flows, wording) and document findings with screenshots in 17+ written audit reports.",
      "Created a dual-reporting method: my hands-on findings, an AI analyst’s UX and copy review, and an independent second review, ending in an accepted / rejected / deferred decision log. I write all findings myself; AI proofreads and offers a second opinion.",
      "Design UI/UX mockups, feature concepts, internal tools, and company presentations, tracked with a clear review changelog.",
      "Support daily operations, including cloud and AI API tooling, and manage the official LinkedIn, X (Twitter), and Discord channels.",
    ],
  },
  {
    year: "2024–25", title: "Founder & Community Operations Lead", company: "Crypters Desert (Digital Community)", period: "Remote · Mar 2024 – Sep 2025 · 1 yr 7 mos",
    points: [
      "Founded and scaled an online Web3 community from 0 to 550+ members; recruited and led a 15+ person remote team of moderators and contributors.",
      "Designed and ran structured engagement programs, including monthly message-based crypto micro-rewards, task bounties, and revenue-share initiatives.",
      "Configured 12 Discord bots for onboarding, moderation, and support ticketing, resolving 100+ member inquiries directly.",
    ],
  },
];
const projects = [
  { title: "Customer Revenue Intelligence", tool: "Power BI", hook: "Subscription behavior, revenue leaks and KPI monitoring", points: ["Tracked subscription contract behavior and isolated consumer revenue leaks across 7,000 active customer rows; built KPI monitoring and interactive dashboards."] },
  { title: "Maritime Operations Command Center", tool: "Tableau Public", hook: "Global logistics, transit risk and operational reporting", points: ["Mapped global logistics telemetry, transit risk levels, route disruptions, and delayed financial impact across critical shipping ports; built operational KPI monitoring."] },
  { title: "JobBasket — AI Job-Screening System", tool: "Google AI Studio", hook: "Product requirements, screening rules and hands-on testing", points: ["Defined the requirements, eligibility rules, screening funnel, and 6-point fit checklist; directed an AI app builder through iterative prompts (code written by AI from my specifications).", "Integrated 8 automatic job APIs and feeds plus 3 on-demand sources, managing API keys, quotas, and spending limits; ran a 75-search data collection (8,194+ records) to stress-test the logic.", "Tested every version and reported 15+ defects; added read-only inbox tracking that matches employer replies to submitted applications."] },
  { title: "Crypfish — AI Trading System", tool: "AI-assisted build", hook: "Trading strategy, risk rules and cloud operations", points: ["Designed the strategy (1-day 50-EMA trend filter, 4-hour support mapping, 15-minute breakout triggers) and risk rules (30% cash reserve, 3-minute circuit breaker, 2:1 bracket orders); code written by AI from my specifications.", "Set up a 24/7 Linode cloud server; installed and ran three AI models (Kronos, FinBERT, Gemini); defined order-book rules using live Level 2 data; connected a Telegram bot for alerts and post-trade reviews; code kept on GitHub."] },
];

export function ResumeDocument() {
  return (
    <article className="resume-surface border border-border p-6 sm:p-12" aria-label="Ali Aldhyaei resume">
      <header>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Ali Aldhyaei</h1>
        <p className="mt-3 text-sm font-medium">Product Operations &amp; QA Specialist | Customer Support &amp; Community</p>
        <p className="mt-3 text-xs leading-6 text-muted-foreground">
          <a href="mailto:ali@bizanalytics.online" className="underline underline-offset-2">ali@bizanalytics.online</a>
          {" · "}<a href="https://bizanalytics.online" className="underline underline-offset-2">bizanalytics.online</a>
          {" · "}Riyadh, Saudi Arabia (Remote) · Canadian citizen
        </p>
      </header>
      <div className="mt-8 space-y-7">
        <section><h2 className="resume-label">Summary</h2><p className="mt-3 text-sm leading-7">Fully bilingual (Arabic/English) operations and QA specialist. Tests AI products end to end by hand, writes clear audit reports, designs UI/UX mockups and internal tools, and runs community and social channels. Founded a 550+ member community and led a 15+ person remote team. Open to QA, operations, support and community roles. Canadian citizen available for remote contract roles.</p></section>
        <section><h2 className="resume-label">Key numbers</h2><p className="mt-3 text-sm leading-7">{facts.map(([value, label]) => `${value} ${label?.toLowerCase()}`).join(" · ")}</p></section>
        <section><h2 className="resume-label">Experience</h2><div className="mt-4 space-y-6">{roles.map(role => <section key={role.company}>
          <h3 className="text-base font-semibold">{role.title}</h3>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">{role.company} · {role.period}</p>
          <ul className="resume-bullets mt-3">{role.points.map(point => <li key={point}>{point}</li>)}</ul>
        </section>)}</div></section>
        <section><h2 className="resume-label">Skills</h2><dl className="mt-3 space-y-3">{skills.map(([label, text]) => <div key={label} className="text-sm leading-7"><dt className="inline font-semibold">{label}: </dt><dd className="inline">{text}</dd></div>)}</dl></section>
        <section><h2 className="resume-label">Projects</h2><div className="mt-4 space-y-5">{projects.map(project => <section key={project.title}>
          <h3 className="text-sm font-semibold">{project.title} ({project.tool})</h3>
          <ul className="resume-bullets mt-2">{project.points.map(point => <li key={point}>{point}</li>)}</ul>
        </section>)}</div></section>
        <section><h2 className="resume-label">Education &amp; languages</h2><p className="mt-3 text-sm leading-7">High School Diploma — Penn Foster High School · English: Fluent · Arabic: Fluent</p></section>
        <section><h2 className="resume-label">Certifications</h2><ul className="resume-bullets mt-3">{certifications.map(([name, org]) => <li key={name}>{name} ({org})</li>)}</ul></section>
      </div>
    </article>
  );
}
