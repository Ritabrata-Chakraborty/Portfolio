# Ritabrata Chakraborty — Research Portfolio

React + TypeScript + Vite. [Live portfolio](https://ritabrata-chakraborty.github.io/Portfolio/).

```sh
npm ci
npm run dev       # http://localhost:3000/Portfolio/
npm run lint      # TypeScript check
npm test          # content, asset, and link checks
npm run build     # production output in dist/
```

## Adding content

Edit `src/data.ts`. Arrays render in source order; project tags and publication types
produce filter buttons automatically. Add as many blogs, skill categories, service
entries, projects, or publications as needed. No template changes are required.

- Images: put files in `public/` and use bare filenames. All asset paths honor Vite's base URL.
- Links: `links: { paper: "https://…", code: "https://…" }`. Unknown link names receive a document icon.
- Publications: peer reviews use `role: "Peer Reviewer"` and are grouped by `shortVenue`,
  with all represented years shown. Other entries render their status, authors, and links.
- Experience: optional shared `group` and `groupDuration` combine roles into one institution
  entry while keeping each supervisor's projects and dates separate.
- Service and memberships: use `service`, rather than awards or education.
- Keep commented-out source entries hidden unless explicitly requested.

`src/components/Portfolio.tsx` contains the shared section, filter, image, and link components.
`src/index.css` owns all colors, sizing, and responsive layout. Projects use four aligned
columns on desktop; writing reserves two columns even when only one article exists.
Click images for the uncropped view. Light mode starts with white; section backgrounds alternate.

Pushing `master` runs `.github/workflows/deploy.yml` and publishes `dist/` to GitHub Pages.
