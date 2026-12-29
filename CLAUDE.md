# Portfolio working instructions

## Run and verify

React 19, TypeScript, Vite, and Lucide. `npm ci`, `npm run dev` (port 3000),
`npm run lint` (type check), `npm test` (content/assets/links), `npm run build`.
GitHub Pages uses `/Portfolio/`; keep images as bare filenames in `public/`.

## Source of truth

- All content is in `src/data.ts`; preserve commented-out entries and user-authored bio copy.
- Resume reference: `/home/rc/Code/GitHub Pages/Research-Resume-CV/Master___Resume.tex`.
  Take new factual wording from that source or explicit user instructions.
- `App.tsx` renders collections; shared section/filter/image/link components live in
  `src/components/Portfolio.tsx`. Filter categories derive from content, not fixed lists.
- Optional `group` / `groupDuration` metadata combines assistantships while preserving
  each supervisor's original projects and dates. The three BITS roles share one group.
- `service` holds IEEE membership and NSS Junoon. Peer Review belongs under Publications
  & Peer Review, grouped by venue across years; it is separate from authored work.
- Keep all writing entries visible; two desktop columns reserve space for another article.
- Optional images, bullets, locations, and links must remain optional. New link names use
  a fallback document icon. Keep `src/types.ts` aligned with renderer requirements.

## Current design preferences

- Profile links use alphaXiv (https://www.alphaxiv.org/@ritabrata-chakraborty-2) instead of ResearchGate.
- Subtitle: Robotics Researcher. Compact serif headings and title-case section headings.
- Large, slightly tilted square portrait. Intro matches the smaller About text size.
- No Research in Focus, contact section, Get in Touch button, or experience tech stacks.
- Aligned project (four desktop columns) and skill grids, not masonry. Center project
  titles, resource buttons, and individually boxed skills.
- Project thumbnails use filled 9:7 crops with a thin frame matching project-type text.
  Click-to-enlarge preserves the full image. Experience-logo padding is only 1px.
- Light mode starts white; alternate full-width surfaces with visible dark-mode contrast.
- Keep one maintainable stylesheet; avoid appending duplicate override rules.

## Content decisions to preserve

GNSS survey: submitted to Springer IJIRA (not IEEE T-AI). BARC experience, projects,
and PPSTA poster stay visible. Retain Computer Programming, AWS S3, and Large-Scale
DRL Exploration. Subject Matter Expert experience and competitive exam results stay
absent. Peer-review entries have no images. GRASP risk-aware work and NUS
Vision-Attention work have no project cards; KU Leuven physics-informed card stays hidden.
Use project titles from the resume's work items, not related publication titles.
MC-NAV publication and project cards describe the current solo work (thrust and body-rate
flight among moving obstacles), with R. Chakraborty as sole author and
no link to the old velocity-control draft. The CSIR-CEERI experience keeps its original
multi-critic item, which is the earlier work.
Railgun has no code link. Do not expose credentials or passwords in public files.

## Git

Preserve unrelated work. Update these instructions with durable changes. Commit and
push to master after verified authorized edits; this triggers Pages deployment.
