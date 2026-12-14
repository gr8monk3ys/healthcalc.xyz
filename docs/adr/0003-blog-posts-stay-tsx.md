---
status: accepted
date: 2026-12-13
---

# Blog post bodies stay TSX

Issue #83 asked whether the blog posts should move out of large TSX files, for example to MDX.

**Measured on master.** There are 75 posts, 53,930 lines in all, 327 to 1,021 lines each (about 719 on average). The posts use plain elements and a few shared components:

- `<li>` 3,643, `<p>` 3,118, `<td>` 2,028, `<strong>` 1,781, `<h2>` 808, `<h3>` 738, `<table>` 82
- Tailwind callout `<div>` 1,952, `<Link>` 1,241
- `<StructuredData>` 81, `<AdBlock>` 72, `<RelatedGuides>` 16, `<RelatedCalculatorLinks>` 16, `<MedicalDisclaimer>` 7

Each post is already lazy-loaded through `blog/[slug]/postBodies.tsx`. Metadata lives in `src/lib/blog/registry.ts`, not in the bodies.

**Decision.** Keep the posts as TSX.

- Plain Markdown cannot express the callouts, tables with styling, `AdBlock`, `StructuredData` or the related-link components, so the only real option is MDX with components. That adds a toolchain (`@next/mdx` and its remark/rehype chain) that the repo does not have.
- Moving to MDX does not remove the deploy per edit. MDX files are compiled into the build like TSX, so a text fix still ships through a deploy. Only a runtime content store (a CMS or database) would, and that is a different, larger decision.
- A migration would rewrite about 54k lines of class-heavy JSX and need a rendered-output and SEO parity check on all 75 pages. A partial migration would leave two ways to write a post, so it is not an option.
- The length of the files is not what costs reading time: the posts are repetitive markup, and the registry already separates the metadata an editor changes most.

**Revisit when** someone needs non-developers to edit posts without a deploy. At that point choose a runtime content source first; MDX alone will not meet that need.

**Not measured:** the share of `next build` and `tsc` time spent on the posts. The decision does not depend on it, since MDX would be compiled in the same build.
