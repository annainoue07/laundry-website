# Laundry World website

Information site for a self-service laundromat in Glendale, CA, built for the
business owner. `SPEC.md` defines the scope. Read it before adding or changing a
page.

## Commands

- `pnpm dev`: run the site at http://localhost:4330. In the Claude app, start
  the `laundry-website` preview instead. Use these rather than the
  `astro dev --background` command in `AGENTS.md`.
- `pnpm check`: check types and formatting
- `pnpm format`: fix formatting
- `pnpm build`: build into `dist/`
- `pnpm test`: build, then test in Chrome at phone and desktop sizes

Use pnpm, never npm or yarn. Keep TypeScript on version 6, because
`@astrojs/check` does not support 7 yet.

## Automation

- Edited files are formatted automatically, and `pnpm check` runs before you
  finish if site files have uncommitted changes. See `.claude/settings.json`.
- `.githooks/pre-commit` blocks commits on `main`, secrets and personal email
  addresses. `pnpm install` turns it on. Never bypass it: fix the cause.
- GitHub runs the same checks on every pull request. `main` accepts only pull
  requests whose `checks` job passed. Never weaken a test or that rule to get a
  change through.

## Hosting

- Cloudflare Workers serves `dist/`, set up in `wrangler.jsonc`. Cloudflare
  builds from GitHub, so never run `wrangler deploy` or `wrangler preview` by
  hand.
- Merging to `main` updates the public site. Give the project lead the pull
  request's preview link and ask them to look before approving.

## Business facts

- Never invent or guess a price, time, service, policy or claim. If it is
  missing, add it to "Questions for the owner" in `SPEC.md`. Exception, agreed by
  the project lead: made-up sample data may fill a gap until the owner answers, if
  the page visibly labels it "Sample". Never launch with samples.
- Facts that appear on the site live in `src/data/business.ts`, prices in
  `src/data/prices.ts` and FAQ details in `src/data/answers.ts`. Do not repeat
  them in pages.
- When the owner confirms a fact, update its status in `SPEC.md` too.
- Do not use photos or review text from Google or Yelp.
- Keep the `noindex` tag until launch.

## Languages

- English, Spanish and Armenian. Write English first.
- Page text lives in `src/text/en.ts` and `src/text/es.ts`, separate from layout.
  Change both together. Each file in `src/pages/[...lang]/` builds every language.
- Armenian is not started. Ask the project lead before adding it.
- Mark Spanish and Armenian text as a draft until a fluent speaker checks it.

## Workflow

1. Start from an up-to-date `main` on a new branch. Never commit to `main`.
2. Make one small change per branch.
3. Check it against "Done means" below, then open a pull request.
4. Stop and ask for approval. Never merge without a clear yes for that pull
   request.

Always ask before spending money, putting the site live, deleting data or adding
a paid service. Choose sensible defaults for technical decisions.

## Done means

- `pnpm check` and `pnpm test` pass, and new pages are added to
  `tests/site.spec.ts`.
- Changed pages were viewed in a browser at 375 px and 1280 px wide, with no
  sideways scrolling or console errors.
- Links and buttons work with a keyboard, and text is easy to read.
- `SPEC.md` and this file still match the project.

## This repository is public

Never commit passwords, keys, `.env` files, personal contact details, customer
information or private messages from the owner.

## Talking to the project lead

The project lead is not an engineer. Keep it plain and short: what changed, what
they need to do, and what comes next. Give one step at a time.

@AGENTS.md
