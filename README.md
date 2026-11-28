# Crucible website

Source of https://cruciblemc.github.io/ - React + Vite + Tailwind. Release data is read live
from the GitHub API of [CrucibleMC/Crucible](https://github.com/CrucibleMC/Crucible).

Pages: `/` (landing, about, downloads) and `/installation/` (step-by-step guide for Java 8 and Java 21+).

```sh
npm ci            # install
npm run dev       # dev server on http://localhost:5173
npm test          # unit tests (vitest)
npm run build     # production build in dist/
npm run deploy    # build and publish dist/ to the gh-pages branch
```
