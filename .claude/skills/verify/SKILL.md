---
name: verify
description: Boots the HealthCalc Next.js dev server and checks that a calculator page, the catalog-built sitemap and the search index respond.
---

# Verify HealthCalc in a running dev server

No environment variables are needed; the site runs without `.env`.

1. Install: `bun install --frozen-lockfile`
2. Start the dev server on a free port, in the background:

   ```bash
   mkdir -p tmp && bun run dev -- -p 3130 > tmp/dev.log 2>&1 &
   ```

3. Wait for it, then check three routes that exercise the calculator catalog:

   ```bash
   for i in $(seq 90); do curl -fsS -o /dev/null localhost:3130/bmi && break; sleep 1; done
   curl -s -o /dev/null -w '%{http_code}\n' localhost:3130/bmi                # 200
   curl -s localhost:3130/bmi | grep -o '<title>[^<]*</title>'                # title contains "BMI Calculator"
   curl -s localhost:3130/sitemap.xml | grep -c '<loc>'                       # > 56 (one per calculator plus blog and hubs)
   curl -s -o /dev/null -w '%{http_code}\n' localhost:3130/search-index.json  # 200
   ```

   A 500, or a sitemap with no `<loc>` entries, means `CALCULATOR_CATALOG` or the blog registry is broken; read `tmp/dev.log`.

4. For a UI change, open `http://localhost:3130/<slug>` for the calculator you touched, submit the form and confirm a result renders.
5. Stop it: `pkill -f '[n]ext dev -p 3130'` (the brackets stop pkill matching its own shell). `next dev` appends a `nextjs-agent-rules` block to the tracked `AGENTS.md`; remove that block (keep the file) and any `tmp/dev.log` you made.

This is a runtime check only. The code gate is `./scripts/verify` (`bun run check` with coverage); browser coverage is `bun run smoke`, which starts its own server and needs none running.
