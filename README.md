# ShipYard

Thoughtful outdoor essentials for open water, open trails, and open weekends.

**GitHub Pages URL (after first deployment):** [https://lokeshsiva2968.github.io/shipyard/](https://lokeshsiva2968.github.io/shipyard/)

Set the repository's Pages source to **GitHub Actions** in **Settings → Pages** to enable the first deployment.

**Lighthouse Performance:** 93/100 (Mobile, production static export served with gzip compression).

![Mobile Lighthouse report showing a Performance score of 93](./lighthouse-report.png)

## Run locally

```bash
npm ci
npm run dev
```

Open [http://localhost:3000/shipyard/](http://localhost:3000/shipyard/).

To build the static site for deployment:

```bash
npm run build
```

The exported site is written to `out/`.
