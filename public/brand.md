# Anderson Homes — Brand Standard

Read `BRAND.md` before you design, build, or write anything for Anderson Homes. If something here and a request disagree, ask. If something here is missing, follow the closest rule and add the answer to this file.

- Live interactive specification: `/brand` (or `#brand` in demo)
- Machine-readable source: `/brand.md`

---

## 1. Who It Is For

1. **Discerning homeowners** across Melbourne's inner eastern suburbs (Kew, Toorak, Hawthorn, Camberwell, Glen Iris, Armadale, Canterbury) and the Mornington Peninsula (Flinders, Cape Schanck, Portsea) planning $1M–$5M+ bespoke residences or heritage transformations.
2. **Leading Melbourne architects & interior designers** evaluating a master builder capable of executing complex architectural detailing on time and with open-book costing transparency.

---

## 2. The Idea in One Line

**Warm architectural limestone paper, deep charcoal ink stages, unhurried scroll-choreographed photography, and a single burnished-bronze accent.**

---

## 3. Voice

- **First-person plural ("we")** anchored by Managing Director Laurie Anderson's 30+ years of personal stewardship.
- **Concrete over superlative.** Name the suburb, the architect, the material (New York marble, Pepperino Grigio stone, zinc cladding, 1920s heritage restoration), and the real metric (`25+ years`, `100+ bespoke residences`, `750m² in under 12 months`).
- **Avoid:** generic builder clichés ("your dream home awaits", "quality you can trust", "world-class solutions"), exclamation marks in headlines, and filler subtitles.
- **Case rules:** Sentence case for headlines and body; tracked uppercase `IBM Plex Mono` solely for architectural coordinates, project numbers, registrations, and category metadata.
- **Buttons name the action:** `Enquire about a build`, `Explore case study`, `View full residence`, `Send project brief`.

**On-brand lines:**
- *"Built alongside Melbourne's finest architects."*
- *"Twenty-five years of bespoke residences across inner Melbourne and the Mornington Peninsula."*
- *"Every cost discussed before work begins. Every weekly walk-through led by the people on site."*

---

## 4. Color

| Token | Hex | Role |
|---|---|---|
| `--ground-paper` | `#F2EEE6` | Primary light page ground (warm architectural limestone, never `#FFFFFF`) |
| `--surface-stone` | `#E7E1D5` | Subtle tonal section band, hairline fills, filter tracks |
| `--surface-card` | `#FAF8F4` | Elevated light card and modal surface |
| `--ground-ink` | `#111210` | Pinned architectural stages and closing monolith (never pure `#000000`) |
| `--surface-ink` | `#1A1B18` | Elevated dark card, drawer header, form inputs on dark |
| `--ink` | `#171614` | Primary text on limestone |
| `--ink-muted` | `#5C5851` | Secondary captions and body descriptions on limestone |
| `--bone` | `#F4F0E8` | Primary text on dark ink |
| `--bone-muted` | `#A39D93` | Secondary metadata and captions on dark ink |
| `--accent` | `#9A7442` | Burnished Architectural Bronze — sole accent hue (on light) |
| `--accent-light` | `#C8A46E` | Burnished Architectural Bronze — high-contrast legibility on dark ink |
| `--line-light` | `rgba(23, 22, 20, 0.12)` | 1px architectural hairlines on limestone |
| `--line-dark` | `rgba(244, 240, 232, 0.14)` | 1px architectural hairlines on dark ink |

**Rules:**
- **One accent hue per page.** Bronze (`#9A7442` / `#C8A46E`) appears only on working indicators: progress rails, active step markers, focus rings, eyebrow rules, and the single italic emphasis word.
- Never apply coloured glows, drop-shadow halos, or multi-colour gradients to cards.
- Preserve Anderson Homes' geometric `AH` roofline monogram rendered cleanly in `--ink` on light and `--bone` on dark.

---

## 5. Typography

- **Display & UI Sans — `Plus Jakarta Sans`:** Architectural neo-grotesque with crisp geometry and warm aperture. Weights `300`, `400`, `500`, `600`.
- **Emphasis Serif — `Instrument Serif` (italic, 400):** Used strictly for **one load-bearing word** per display headline (e.g., *"Built for *generations*."*) and pull-quote numerals.
- **Architectural Readouts — `IBM Plex Mono` (400, 500):** Coordinates, Melbourne local time, project numbers (`01 / 06`), registrations (`CDBU 50536 · DBU 18312`), and table years (`tabular-nums`).

| Role | Size | Weight | Line Height | Tracking |
|---|---|---|---|---|
| Hero Display | `clamp(2.75rem, 6.4vw, 5.75rem)` | 400 | `0.95` | `-0.035em` |
| Section Display | `clamp(2.1rem, 4.4vw, 3.85rem)` | 400 | `1.02` | `-0.03em` |
| Subheading / Card Title | `clamp(1.25rem, 1.8vw, 1.65rem)` | 500 | `1.2` | `-0.02em` |
| Body | `1rem`–`1.0625rem` | 400 | `1.6` | `-0.01em` |
| Mono Readout | `0.6875rem` | 400–500 | `1.4` | `+0.14em` (uppercase) |

**Don't:**
- Never italicise more than one word in a headline.
- Never set tracking to `0` on display type above `36px`.
- Never use `Poppins`, `Arial`, or system sans defaults for display headings.

---

## 6. Layout

- **Max content container:** `1360px`, horizontal gutter `clamp(1.25rem, 4vw, 3.5rem)`.
- **Reading measure:** `56ch` max for editorial paragraphs.
- **Spacing rhythm:** Generous vertical breathing room (`clamp(5rem, 10vw, 9rem)`) between quiet bands.
- **Radii:** Action buttons `999px` (pill); primary editorial cards and drawers `12px`–`20px`; architectural photograph frames `4px`–`6px` (crisp gallery edges).
- **Stage handoffs:** Every pinned stage ends with a solid ground apron matching the following band so transitions have zero seam.
- **Closing:** Every top-level page finishes with the full-width edge-to-edge measured `ANDERSON HOMES` wordmark (`fitText`).

---

## 7. The Signature Elements

1. **The Architectural Aperture Hero (`240svh`):** Opens on full-bleed twilight architectural photography, gently frames the residence into a museum spread as you scroll, and hands off seamlessly onto warm limestone paper.
2. **The Sideways Residence Reel (`360svh`):** Vertical scroll glides six landmark residences past a focus line on deep charcoal ink while each photograph drifts within its matte frame.
3. **The Sticky Editorial Build Journey (`290svh` desktop):** A split editorial stage pairing a vertical bronze progress rail through Anderson Homes' four collaborative build phases with full-bleed architectural photography that transitions cleanly at each stage.

---

## 8. Components

- **Top Navigation (`Navbar`):** Single-row, non-wrapping bar (`max 5` links + direct `03 9873 4044` phone pill + `Enquire` CTA). Never wraps at `1024px+`; collapses cleanly into a full-height architectural drawer below `960px`.
- **Primary Button (`.btn-primary`):** Solid `--ink` fill with `--bone` text on light (inverted on dark), `999px` radius, `14px 26px` padding, `200ms` background/border ease. Two buttons side-by-side at most.
- **Case Study Drawer (`ProjectDrawer`):** Slide-over monograph sheet with architectural photography gallery, suburb, architect credit, key build highlights, and direct enquiry handoff.
- **Honours Ledger (`AwardsSection`):** Tabular hairline list filterable by year/honour — zero empty boxes or overlapping arrows.
- **Consultation Form (`ContactSection`):** Explicit top labels, real project types and budget bands, inline validation, and clear local-demo confirmation state.

---

## 9. Motion

- **Single `requestAnimationFrame` loop** advancing `Lenis` (`lerp: 0.09`, disabled under `prefers-reduced-motion`).
- **Scroll-driven motion:** Pure arithmetic on `pinProgress` (`easeOutCubic` / `smoothstep`) written directly to refs — zero CSS transitions on scroll-driven properties.
- **Timed entrances (`data-reveal`):** `800ms cubic-bezier(0.16, 1, 0.3, 1)`, hidden only when `.js` is on `<html>`.
- **Hovers & toggles:** `200ms cubic-bezier(0.2, 0.7, 0.1, 1)`.
- **Reduced motion:** Disables Lenis smoothing, halts ambient parallax drift, and renders all reveal elements immediately visible.

---

## 10. Imagery

- **100% genuine Anderson Homes project photography** downloaded and served locally from `/media/`. Zero hotlinking, zero stock architecture, zero animated GIFs.
- **Framing:** Full-bleed twilight hero (`16:9` / viewport-adaptive), `4:5` editorial reel frames with `scale(1.14)` parallax buffer, `4:3` and `16:10` archive plates.
- **Text over imagery:** Only over natural dark twilight gradients (`linear-gradient` scrim at bottom edge max 55% opacity) — never heavy washed overlays over daylight interiors.

---

## 11. Accessibility

- Contrast ratio ≥ `4.5:1` for body copy and `≥ 3:1` for large display and UI controls on both limestone and dark ink grounds.
- Visible `2px solid var(--accent)` focus-visible rings on all interactive elements.
- Full keyboard support (`Escape` closes case study drawer and mobile menu; semantic landmarks `<header>`, `<main>`, `<section>`, `<footer>`).
- Live scroll counters marked `aria-hidden="true"`; discrete chapter titles use `aria-live="polite"`.

---

## 12. Where Things Live

| System Part | File |
|---|---|
| Design tokens & typography | `src/index.css` |
| Verified copy, projects, awards, team | `src/data/content.ts` |
| Scroll engine & math | `src/lib/scroll.ts` |
| Fit-to-width wordmark & reveals | `src/lib/dom.ts` |
| Pinned hero stage | `src/components/HeroStage.tsx` |
| Sideways portfolio reel | `src/components/PortfolioReel.tsx` |
| Drawn architectural process | `src/components/ProcessPath.tsx` |
| Selected works archive & drawer | `src/components/SelectedWorks.tsx`, `src/components/ProjectDrawer.tsx` |
| Honours ledger & testimonials | `src/components/AwardsSection.tsx`, `src/components/TestimonialsSection.tsx` |
| Leadership & consultation | `src/components/TeamSection.tsx`, `src/components/ContactFooter.tsx` |
| Live brand standard view | `src/components/BrandPage.tsx` |

---

## 13. References & Provenance

- **Brand & Content Source:** Live audit of `https://andersonhomes.com.au/` (real projects, photography, HIA/MBV awards, testimonials, team, and builder registrations `CDBU 50536` / `DBU 18312`).
- **Scroll Architecture & House Style:** Measured from Scrolltide AI Studio (`house-style.md`, `patterns/engine.md`, `patterns/reel.md`, `patterns/drawn.md`, `patterns/type.md`, `patterns/reveals.md`).
- **UI Restraint & Brand Standard Methodology:** `design-taste` + `no-slop-ui`.
