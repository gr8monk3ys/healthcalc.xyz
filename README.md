# HealthCalc

Free health and fitness calculators, from BMI and body fat to the Army fitness test. No account, and
the math runs in your browser.

[healthcalc.xyz](https://healthcalc.xyz) · [Design](DESIGN.md) · [Decisions](docs/adr) · [Changelog](CHANGELOG.md)

![HealthCalc home page: a black and yellow layout with a "Calculator Facts" panel, drawn like a nutrition label, listing 56 calculators in 9 categories](docs/screenshot.png)

## The answers are worked out by hand

A test that asserts whatever the function returned last time proves nothing. So every calculator here has
cases worked out on paper first, with the steps written down and the source named:

```ts
bmi: {
  basis: 'published',
  source: 'WHO adult classification: weight ÷ height²; cut-offs 18.5, 25, 30. ...',
  cases: [
    {
      working: '70 ÷ 1.75² = 70 ÷ 3.0625 = 22.857 → 22.9',
      expected: 22.9,
      actual: () => round(calculateBMI(175, 70), 1),
    },
```

The test reads the working too: it must arrive at the number under test. Adding a calculator without cases
fails the suite.

`basis` is the honest part. For 37 of the 56 (December 2026), the formula or cut-offs come from the
named source. For the other 19 it says `site`: the arithmetic is checked, but the rule is this site's
own or could not be traced to a primary source. The body frame ratios, for example, are "widely
reprinted; no primary source found". All of it is in
[`handWorkedCases.test.ts`](src/utils/calculators/handWorkedCases.test.ts).

## What is there

- **Nine categories:** weight loss, body composition, metabolism, nutrition, performance, recovery,
  pregnancy, vitals and utilities.
- **Metric or imperial**, switched once in the header. Typed values convert with it.
- **Saved results** stay in `localStorage`. Sign in with an emailed link and they sync.
- **Chains** that carry one set of answers through several calculators.
- **Embeds** for four of them (BMI, TDEE, body fat and calorie deficit), served from `/api/embed/<slug>`.
- **A blog and guides**, and one search over everything.

The results are estimates, and the pages say so. This is not medical advice. The site carries ads and
affiliate links.

## Run it

Needs [Bun](https://bun.sh) and Node 24. No environment variables.

```bash
git clone https://github.com/gr8monk3ys/healthcalc.xyz.git && cd healthcalc.xyz
bun install
bun run dev          # http://localhost:3000
```

`.env.example` documents the optional ones: Supabase, Resend, Postgres, Sentry, analytics and ads.

## How it fits together

- `src/constants/calculatorCatalog.ts` lists every calculator. The routes, category pages, sitemap, search
  index and smoke tests are all built from it, so no page has to hold the count.
- `src/utils/calculators/` holds the math as pure functions. `calculateBMR` and `calculateTDEE` live in
  `tdee.ts`; the calorie, macro and keto calculators import them instead of deriving their own.
- `src/app/(default)/<slug>/` is one calculator's page. They share one form hook and one layout.
- Saved results live in Supabase behind row-level security. Newsletter and contact submissions go to
  Postgres in production and `node:sqlite` on your machine
  ([ADR 0002](docs/adr/0002-saved-results-in-supabase-submissions-in-own-store.md)).
- `src/proxy.ts` handles the canonical host, security headers and old locale-prefixed URLs. Only English
  ships.

`bun run create:calculator` scaffolds a new one.

## Development

```bash
bun run check               # prettier, eslint, tsc, import boundaries, vitest
bun run test -- --run       # unit tests only
bun run build
bun run smoke               # Playwright: every calculator route renders
bun run test:e2e            # the full Playwright suite
```

Playwright needs `npx playwright install chromium` once. CI runs all of it on every pull request.

## License

[GPL-3.0](LICENSE). Made by [Lorenzo Scaturchio](https://lscaturchio.xyz).
