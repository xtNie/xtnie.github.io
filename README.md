# Xiangtong Nie

My English homepage, built with Astro. The root page covers research. The other sections are Writing and Personal. The introductory slideshow and generated illustrations were inspired by [Rongsheng Wang’s homepage](https://w-r-s.github.io/) ([original source](https://github.com/w-r-s/w-r-s.github.io)).

The homepage omits empty lists of papers and projects. The old research URL redirects to the homepage, and the old About page redirects to Personal.

## Run locally

Node 22.19+ and pnpm 10.11:

```sh
pnpm install
pnpm dev
pnpm check
pnpm test
pnpm build
```

## Add content

See [the content guide](docs/CONTENT.md) for research and writing. Edit the profile in `src/data/site.ts`, `src/pages/index.astro`, and `src/pages/personal.astro`. The short introduction lives in `src/components/MeetMe.astro`. The illustrations are generated at build time from `src/pages/art/[scene].svg.ts`.

The gallery is offline. Keep originals in `../photography-originals/` outside the checkout. The old import scripts remain available for future use. Anything placed in `public/` gets published.

## Deploy

Canonical address: **https://xtnie.github.io/**. The GitHub user-site repository must be named **xtnie.github.io** under **xtNie**. In Settings → Pages, select **GitHub Actions** as the deployment source. The workflow checks, tests, and builds pull requests; pushes to `master` also deploy.

The default base path is `/`. For a temporary project-site deployment, set `SITE_BASE` to its repository path. `SITE_URL` defaults to `https://xtnie.github.io`.
