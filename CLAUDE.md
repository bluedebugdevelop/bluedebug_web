@AGENTS.md

## Deploy

- **Hosting: GitHub Pages** (`.github/workflows/pages.yml`, on push to `main`). The workflow builds with
  `STATIC_EXPORT=1`, which switches `next.config.ts` to `output: "export"` + `trailingSlash` + unoptimized images.
  Local check: `STATIC_EXPORT=1 npx next build` → `out/`.
- Without `STATIC_EXPORT` the app still builds for `next start` (`npm run dev` / `npm start` locally).
- The old Railway web service was deleted (Dec 2026); only the `contacto` function remains there. DNS is at
  Namecheap: four `A @` records to GitHub's IPs and `www` CNAME to `bluedebugdevelop.github.io`.
- If GitHub does not issue the HTTPS certificate after a DNS change, remove and re-add the custom domain in
  Settings → Pages (needs the `bluedebugdevelop` account). Waiting 4+ hours did not fix it; this did.
- **Contact form** posts to the Railway Function `contacto` (project "BlueDebug Web"), URL in
  `site.contactEndpoint`. It holds `RESEND_API_KEY` / `CONTACT_TO` / `CONTACT_FROM` and allows only the
  bluedebug.com origins (CORS). Pages can't hold secrets: never call Resend from the client.

## Traps already paid

- No Route Handlers that read the request, no server actions, no `next/headers`: the export fails.
- Metadata routes (`robots.ts`, `sitemap.ts`, `og.png/route.tsx`) need `export const dynamic = "force-static"`.
- The social image is `app/og.png/route.tsx`, not `opengraph-image.tsx`: Pages types files by extension and the
  convention file is emitted without one (served as octet-stream).
- Dynamic routes need `generateStaticParams` + `dynamicParams = false`.
- Prefetch requests for `/portfolio/*` segment files 404 in the console (Next 16 export naming); navigation is fine.
- Pages cannot answer 301: old URLs are static pages with a meta refresh in `public/vistas/`. The VBStats legal ones
  are linked from the installed app — do not delete them.
- Legal pages (`/aviso-legal`, `/privacidad`): text in `src/data/legal.tsx`, owner data only in
  `src/lib/legal-config.ts`. While any required field is empty, neither the pages nor their links are built.
- Everything in `public/` gets published. Logo drafts and spare captures live in `tools/`.
- Service pages: `src/data/services.ts` + `app/[service]/page.tsx`. Adding one there puts it in the footer and sitemap.
