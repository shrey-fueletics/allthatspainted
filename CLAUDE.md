# All that's painted website

Static website for allthatspainted.com, a studio making story-led murals and wallcoverings. It was migrated off Wix and is built with Astro.

## Standing rules from the owner
- Never create a file, edit code or config, push, open a PR, or deploy without asking first and getting a yes.
- Push only to a side branch (such as `claude/...`), never to `main`. The owner pulls the branch into their local folder with GitHub Desktop, tests it, then merges to `main` and pushes it themselves. Only `main` goes live.

## Commands
- `npm install`: install dependencies (needs Node 22.23.4 or newer, see `.nvmrc`)
- `npm run dev`: local preview at http://localhost:4321
- `npm run build`: build the static site into `dist/`

## Structure
- `src/pages/`: one file per page; the file name is the address (for example `process.astro` is /process). The pages were renamed from their old Wix addresses on 29 December 2026, and `public/_redirects` sends each old address to the new one. When renaming a page, add a 301 line there and update its links (most are in `src/data/nav.ts`).
- `src/content/projects/`: one Markdown file per project. The file name is the URL slug (/projects/<slug>). `category` decides which gallery page lists it: `bespoke-murals`, `patterns`, `kids-mural` or `explorations-and-crafts`. `order` sorts each gallery.
- `src/content.config.ts`: the project fields, mirroring the Wix CMS "Projects" collection.
- `src/data/nav.ts`: main menu, footer links, contact email and phone.
- `src/layouts/BaseLayout.astro`: page shell (head tags, header, footer).
- `src/assets/images/`: all photos and artwork. Astro turns them into WebP in several sizes at build time, so each screen downloads only the size it needs. Use `<Image>` from `astro:assets` (or `image()` paths in project Markdown files), not plain `<img>`.
- `public/`: files served as-is, such as the logos and favicon in `public/images/site/`.

## Hosting
- Planned host: Cloudflare Pages, deploying from the `main` branch (build command `npm run build`, output `dist`).
- The domain is registered at GoDaddy, which also runs its DNS. Email uses Google Workspace (MX record), so leave MX records untouched when switching DNS.
- The contact form posts to `/api/enquiry`, a Cloudflare Pages Function (`functions/api/enquiry.ts`) that emails info@allthatspainted.com through Resend. It only runs on Cloudflare, not in `npm run dev`. Settings in Cloudflare Pages: `RESEND_API_KEY` (secret, required); `TURNSTILE_SECRET_KEY` plus the build variable `PUBLIC_TURNSTILE_SITE_KEY` turn on the spam check; `ENQUIRY_TO` (one address, or several separated by commas) and `ENQUIRY_FROM` are optional.
- Analytics: PostHog (organization "All Thats Painted", project allthatspainted.com, US cloud). Turned on by the build variable `PUBLIC_POSTHOG_KEY` in Cloudflare Pages; without it there is no cookie banner and nothing is tracked. `src/scripts/analytics.ts` starts PostHog opted out with no storage, and `src/components/CookieBanner.astro` opts in only when a visitor clicks Accept. The contact form records `enquiry_sent` with the project kind only.

## Migration status
- Done: skeleton with every kept page and all 11 project pages as placeholders.
- Next: copy text and images from Wix, match the design, set up Resend and the contact form settings, deploy a preview, then switch the domain.
- Dropped from Wix: the store, /copy-of-projects, /services-4 and /inquiry-services-page.
