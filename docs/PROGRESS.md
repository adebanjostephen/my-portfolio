## This is your progress file to drop your progress anytime you are working on a task.
Fill the respective header with their relative context on the task you are working on. 

## Current task
- Add a `Social Proof` card below the About section's "Let's collaborate!" button (spec: `docs/specs/Social-proof.md`, ref images: `public/spec-images/Social_Proof.jpg`, `public/spec-images/refrence_image.png`). Done.
- Add the Certified Tutor section below the certificate in Projects (spec: `docs/specs/Certified-tutor.md`, refs: `public/spec-images/certified_tutor.jpeg`, `public/spec-images/refrence_certified_tutor.png`). Done.

## Previous task
- Add the `ML Model Portfolio` project (spec: `docs/specs/Rag-pipeline-spec.md`) and show it on the home page. Done.
- Revamp the project detail page (spec: `docs/specs/Project-page-spec.md`, ref image: `public/spec-images/claude_project_page_revamp.png`). Done, waiting for a visual check in the browser.
- Fit the DeepLearning.AI certificate on the Projects section (spec: `docs/specs/Agent-spec.md`). Done.



# Goals Accomplished
- Blue marker: "Technologies" now sits inside the description card, right under the description text. It keeps its original divider and spacing (`hr mt-8 mb-8`, `mt-3` tag list).
- Brown marker: Focus / Model Stack / Outcome are out of the description card and split into two cards in a grid below it:
  - Card 1: Focus + Model / System Stack
  - Card 2: Outcome
- Both cards use the same border, radius, padding and background as the description card (`rounded-xl border p-4 sm:p-6 md:p-4 bg-[#FAFAFA]`).
- Responsive: one column on mobile/small tablets, two columns side by side from `md` up. Gap is `gap-4 sm:gap-6`, with `mt-6` above the grid.
- Certificate (previous task): fills the full width of the projects grid, with the "View All" button centered above it.
- ML Model Portfolio (current task): a new project modeled on `/project/rag-pipelines` with the exact title, show, description, and technologies from the spec, no Focus / Outcome block, and four dropdown entries pointing at the local `.ipynb` files in `public/jupyter-notebook`.
- Notebook dropdowns show the Jupyter logo (orange `#F37626`) for local `.ipynb` links; Colab links keep the Colab logo.
- ML Model Portfolio is now one of the five projects on the home page (`projects.slice(0, 5)`), and it also shows in the View All (`/projects`) section.
- Social Proof card: small gray "Social Proof" label with a semibold "Social Proof" heading below it; the card contains a "• Daily Tech Videos" bullet, a large "2025-2026", the description "Daily Videographer, making tech videos and sharing on social platforms.", and YouTube / X / Instagram icons (medium, hover scale) in that order. The card border is light gray and turns light blue on hover; reduced motion disables the hover scale.
- Social Proof watermark: a large light-gray "18" sits in the card's bottom-right corner, inside its bounds. On card hover its opacity rises (0.7 → 1) in sync with the card's light-blue border hover.
- Certified Tutor: added a left-aligned "Teaching" label, "Certified Tutor" heading, exact spec description, and native pause/play video controls. The description sits above the rounded video on desktop and mobile; the section is below the certificate.



## Completed
- `src/components/ProjectPageContent.tsx`:
  - Moved the Technologies block up under the description text.
  - Added `hasModelStack` / `hasFocusBlock` helpers.
  - New grid after the description card. A card only renders if it has data. If only one card has data, the grid stays one column so the card takes the full width instead of half.
  - Added `min-w-0` to the grid cards so long tag lists wrap instead of overflowing, and `inline-block` to the stack tags so their padding wraps cleanly.
- `src/components/Project.tsx` (previous task): certificate layout.
- Ran `npx tsc --noEmit` and `eslint` on the changed file. Both pass.
- `_data/data.ts`: added the `ML Model Portfolio` project with `lang`, `img`, and four `pipelines` entries.
- `src/lib/filter-pipelines.ts`: filter now accepts local `/jupyter-notebook/` files alongside Colab links.
- `src/components/PipelineCard.tsx`: shows the Jupyter logo for local notebook URLs, Colab otherwise.
- `public/img/ml-model-portfolio.png`: placeholder card image (1200x679) — replace with a real screenshot when ready.
- `src/components/Project.tsx`: home page now renders `projects.slice(0, 5)` instead of the first four.
- `_data/data.ts`: moved `ML Model Portfolio` ahead of `Notion App Clone` so it lands in the home page's first five.
- Ran `npx tsc --noEmit`, `npx eslint` on the changed files, and `npm run build` (with a dummy `RESEND_API_KEY`). All pass.
- `src/components/SocialProof.tsx`: new Social Proof card (small gray label + semibold heading, "• Daily Tech Videos" bullet, large "2025-2026", description, and YouTube/X/Instagram icons with hover scale; light gray border that turns light blue on hover).
- `src/components/SocialProof.tsx`: made the card `relative group` and added a decorative "18" watermark (absolute bottom-right, `text-gray-300`, `opacity-70` → `group-hover:opacity-100`, `pointer-events-none`), so it sits inside the card and its opacity animates in sync with the border hover.
- `src/app/page.tsx`: renders `<SocialProof />` between `<About />` and `<Project />`.
- Ran `npx tsc --noEmit` and `npx eslint` on the changed files. Both pass. Verified in the browser: the card renders below the "Let's collaborate!" button, the icons scale on hover (and stay unscaled under `prefers-reduced-motion`), and the card border turns light blue on hover.
- `src/components/CertifiedTutor.tsx`: added the teaching heading, exact description copy, and a native `<video controls preload="metadata">` sourced from `/video/certified_tutor_video.mp4`.
- `src/components/Project.tsx`: mounted `<CertifiedTutor />` directly below the certificate.
- `tests/certified-tutor.test.cjs`: added checks for required copy, stacked native player configuration, and placement after the certificate. `node --test tests/certified-tutor.test.cjs`, `npx tsc --noEmit`, and `npx eslint src/components/CertifiedTutor.tsx src/components/Project.tsx` pass. `npm run build` passes with a dummy `RESEND_API_KEY` because the existing `/api/send` route requires a key during build.
- Browser verification: at 390px and 1440px viewport widths, the video stayed within the page width; browser media metadata loaded (67.6 seconds), and controls were enabled with playback paused by default.


## Architectural descision
- Kept the grid cards inline in `ProjectPageContent` and did not create a new component. They are small and only used on this page.
- Certificate: kept inside the Projects section. If more certificates are added, move them into a `Certificates` component backed by `_data/data`.
- PipelineCard picks the logo from the URL prefix (`/jupyter-notebook/` -> Jupyter, Colab prefix -> Colab) instead of adding a `type` field, so existing data stays unchanged.
- `ML Model Portfolio` is placed fifth in `projects` (after `StartupFounder`, before `Notion App Clone`) so it appears on the home page's five-project grid; `Notion App Clone` remains available only under "View All" (`/projects`).
- `SocialProof` is a standalone section component mounted in `page.tsx` (like the other home sections), so `About.tsx` stays untouched.
