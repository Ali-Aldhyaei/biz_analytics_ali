<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep Tableau's external embed in its own browser-initialized component on a fixed desktop canvas, scaling its outer frame to prevent Tableau from switching to an excessively tall mobile layout.
- Keep JobBasket's image presentation in its dedicated portfolio component, independent of dashboard embed framing, so its proportions and full-size link remain intact.
- Bundle site images as real files in src/assets (plain Vite imports), not .asset.json CDN pointers — the site is also self-hosted on Cloudflare, where Lovable's /__l5e asset URLs don't exist.
- Hero centrepiece and section readout dock live in src/components/portfolio/TelemetryCore.tsx; dock readouts are keyed by section id, so renaming a section id must update that map.
- Embedded dashboards sit under a ScrollShield overlay so page scrolling is never captured by the iframe.
- Visual system: white canvas with black bands (`data-band="dark"` sections) and blue accent, rounded corners (no chamfers); hero shows only the real portrait (no orb/3D blob); colour comes only from section light — why: user found dark themes untrustworthy and the orb unpleasant.
- Section light: blue is the only accent; legacy tint tokens (green/lime/teal/red/rose/sand) are aliased to blue or white so older class names stay valid; each section sets `--tint` (tokens, `terrain` + `light-edge` utilities); TelemetryDock's `scenes` map sets the registered `--scene`/`--under` colours on <html> so the fixed Backdrop light fades between sections — why: one cheap, smooth colour transition without per-section backgrounds.
- Project and role cards show a hook + `Metrics` first and put details in `ReadMore` (src/components/portfolio/ui.tsx) — why: visitors skim; details stay one click away.
- Metrics uses one white plate with a horizontal end-only mask behind its content and solid internal dividers; stack facts on phones — why: preserve clear facts without harsh outer ends or fading text.
- Experience/project/dashboard logos sit in `LogoBadge` (ui.tsx): the logo itself, no added background or border (user rejected octagon rims) — why: user wants every logo presented like their own.
- Buttons use the `btn` + `btn-solid`/`btn-outline` utilities in src/styles.css — why: user wants every button to match as one brand.
- Header switches to dark styling via `data-over="dark"` (IntersectionObserver on `[data-band="dark"]` in Nav) — why: header must stay readable over the black band without hiding.
- Headings use `type-section` / `type-card` utilities in src/styles.css — why: one type scale across sections.
- Projects section (`Projects` in JobBasket.tsx) is the only content of the black band: heading left, a card shelf right in order Power BI, Tableau, JobBasket, Crypfish with no outer tray box; clicking a card opens its details or live embed below. Dashboards pass in via the `dashboards` prop; Power BI card keeps id `dashboards` for nav/dock — why: user wanted one shelf instead of boxes inside boxes. Headings and subtitles never end with a period.
- Section readout dock sits bottom-right on every screen size — why: user wants it in the corner on phones too, not top-centre.
- AYN and Crypters use editorial text, metrics and expandable details without a standing mascot or fantasy artwork; preserve the original styling elsewhere — why: Ali rejected the wider clean redesign but kept these two sections.
- ResumeDocument.tsx owns the plain white, single-column resume and local PDF download; use /resume and preview-first homepage navigation without a document window; open the preview at the top on entry — why: avoid duplicate content and surprise downloads.
- Scope skills hover palette changes to .skill-card and resume colours to .resume-surface — why: reinforce black/white/blue without changing the locked Projects area.
- Hover light is the `lamp-tile` class (and `.skill-card`) in src/styles.css: the touched tile turns black with a fixed overhead light from the `--lamp` tokens, never a pointer-following glow; `SkyLamp` (index.tsx) is the per-section overhead light for white sections only — why: user wants a cold lamp that lights what is touched, and rejected mouse-following glows.
- About me, AYN and Crypters use a two-column body on desktop: summary left, `Highlights` or fact tiles right, `ReadMore` full width below — why: one narrow left column left half the screen empty.
- `Metrics` figures count up once on entering view via `LiveNumber` (ui.tsx), skipped for reduced motion — why: cheap life without continuous animation.
