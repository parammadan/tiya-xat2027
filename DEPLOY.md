# Deployment (not done yet)

Nothing has been pushed or deployed. The repository exists only locally (`git init`, local commits). These are the steps for when Param decides to publish.

## GitHub Pages (planned)

- **Repository (to create):** `parammadan/tiya-xat2027`. A free-plan Pages site needs a **public** repository.
- **Site (after deploy):** `https://parammadan.github.io/tiya-xat2027/`. The Vite `base` is already `/tiya-xat2027/` for build and preview.

### Before making the repository public, decide on

- `BLUEPRINT.md` (the internal design register) is **not** in the repo or its history. Only `content/KEYS.md` (heading + key line per paper, generated locally by `npm run keys`) is committed, and CI cross-checks every key against it.
- Tiya's name, every question, every key and every solution become public (same trade-off as the CAT site).

### How it deploys

`.github/workflows/deploy.yml` runs on every push to `main` (or by hand from the **Actions** tab):

| Step | Command |
|---|---|
| Install | `npm ci` |
| Import the papers listed in `scripts/papers.ts` | `npm run import` |
| Validate questions, options, keys (vs solutions and `content/KEYS.md`) | `npm run validate` (fails the deploy on any error) |
| Unit tests | `npm test` |
| Type-check and build `dist/` | `npx tsc --noEmit && npx vite build` |
| Publish | official `actions/upload-pages-artifact` and `actions/deploy-pages` |

In CI the byte-identical check against `~/Desktop/XAT2027/<paper>/` is skipped (the originals are not in the repo); it runs locally on every `npm run validate`, as does the check that `content/KEYS.md` matches `~/Desktop/XAT2027/BLUEPRINT.md`.

### First deploy, step by step

```bash
cd ~/Desktop/XAT2027/simulator
npm run build && npm test && npm run e2e
gh repo create parammadan/tiya-xat2027 --public --source . --push
# GitHub → Settings → Pages → Source: GitHub Actions
gh run watch
E2E_URL=https://parammadan.github.io/tiya-xat2027/ npm run e2e   # verify the live site before calling it live
```

The app uses hash routes (`#/exam/...`), so refresh and back/forward work without server rewrites.

## Cloudflare Pages (alternative)

`npm run build`, then upload `dist/` through **Workers & Pages → Create → Pages → Upload assets**. For a site served at a domain root, change `base` in `vite.config.ts` to `/` first.
