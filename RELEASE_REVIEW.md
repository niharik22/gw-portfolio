# Public Portfolio Release Review

## Automated verification

- `npm test` passes the recruiter journey, section order, Case Study structure, accelerator status, capability/career content, public-safety rules, semantic structure, and reduced-motion behavior.
- `npm run validate` passes the centralized Public Portfolio content model against private-detail, pilot-language, credential, evidence-count, and résumé-link safeguards.
- The local server responds with `200 OK` at `http://127.0.0.1:4173/`.

## Rendered browser verification

- Compact mobile: 390 × 844; no horizontal overflow; menu opens, closes, and navigates to Selected Work.
- Standard desktop: 1024 × 800; all three Case Studies, both accelerators, and all four credentials render without horizontal overflow.
- Wide desktop: 1600 × 900; the Hero, navigation, and all content counts render without horizontal overflow.
- Individually reviewed desktop states: Hero, Selected Work, AI Delivery Accelerators, and Career & Credentials.

## Copy Review Checklist

- [x] Public claims are supported by the approved résumé, LinkedIn export, or user-confirmed context.
- [x] Contribution language avoids sole ownership and formal people-management claims.
- [x] Alfa Insurance appears only as text context; no client logos, screenshots, or internal nomenclature are published.
- [x] Both AI Delivery Accelerators are marked `In design / pilot` and avoid delivered-system claims.
- [x] Case Studies contain no more than two public-safe evidence points.
- [x] SAS and earlier Guidewire credentials are excluded.
- [x] No résumé download or attachment is present.
- [x] Email, GitHub, and LinkedIn use the approved destinations.

## Accessibility review

- [x] Semantic header, navigation, main, section, article, aside, and footer landmarks are present.
- [x] Heading order begins with one H1 and continues through section H2s and item H3s.
- [x] The Hero Headshot has meaningful alternative text.
- [x] A skip link, visible focus treatment, and keyboard-operable mobile menu are present.
- [x] Text and controls use the high-contrast dark visual system.
- [x] Motion is decorative, progressively enhanced, and disabled for reduced-motion preferences.
