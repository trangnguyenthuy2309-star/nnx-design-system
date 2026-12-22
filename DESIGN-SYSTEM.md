# NNX INSURANCE — Design System

**Công ty Cổ phần Công nghệ Ngôi Nhà Xanh (NNX Insurance)** Hệ thống phân phối bảo hiểm toàn quốc · *Thu mua rủi ro — đem cho hạnh phúc*

This is the source-of-truth design system for the NNX Insurance brand: an insurtech startup distributing **non-life (phi nhân thọ)** insurance products to everyday Vietnamese families. The brand voice is **trustworthy + modern + friendly** — warmer than a traditional bank, more premium than old-school insurance — and is aimed at a mass-market audience including blue-collar customers and people new to insurance.

- **Channels:** Facebook Fanpage, TikTok, YouTube, website `nnx.com.vn`
- **Contact:**  1900 9129 · nnx.com.vn  · support@nnx.com.vn
- **Address:** Tầng 6, Tòa nhà G-Group Tower, 05 Nguyễn Thị Duệ, Phường Yên Hòa, Hà Nội
- **Scale:** \~30-person startup in fast-growth mode

## Sources provided

This system was built from a written brand brief plus uploaded assets:

- `assets/logos/nnx-logo-dark.png` — full logo for light surfaces (green NNX + gold X + grey "INSURANCE")
- `assets/logos/nnx-logo-light.png` — logo for dark/green surfaces (white wordmark + gold X)
- `assets/brand/color-swatch-reference.png` — official palette reference
- `uploads/Font Gilroy VH Full.rar` — the SVN-Gilroy family; now unpacked and self-hosted in `fonts/`.

No codebase or Figma file was provided, so the **website UI kit and slides are representative designs built strictly from the brand rules** — not recreations of an existing `nnx.com.vn` layout. Swap in real screenshots/structure to make them pixel-accurate.

---

## ✅ Brand font (self-hosted)

The official brand font **SVN-Gilroy** is now self-hosted from `fonts/` and wired via `@font-face` in `tokens/fonts.css` (weights 300/400/500/600/700/800, plus 900 Heavy and matching italics). Montserrat remains only as a graceful CDN fallback in the stack:

```
--font-brand: 'SVN-Gilroy', 'Montserrat', system-ui, sans-serif;
```

---

## CONTENT FUNDAMENTALS — how NNX writes

- **Language:** Vietnamese, with diacritics always correct. English only for established tech terms (insurtech, online, app).
- **Tone:** warm, plain-spoken, encouraging. NNX *demystifies* insurance — never legalistic or cold. Think "a friendly neighbour who happens to be an expert."
- **Address the reader as a family/individual**, not a corporate entity. Use inclusive phrasing ("cho mọi gia đình Việt", "an tâm cho tổ ấm").
- **Casing:** Headlines are **bold sentence-case or lowercase** for warmth, not ALL-CAPS shouting. UPPERCASE is reserved for short eyebrows/labels ("HỆ THỐNG PHÂN PHỐI BẢO HIỂM TOÀN QUỐC") with wide letter-spacing.
- **Numbers as proof:** lead with concrete tech promises — "bồi thường 60 phút", "xử lý 24h", "100% online", "63 tỉnh thành". These are the brand's credibility.
- **Key messages / approved phrases:**
  - "Hệ thống phân phối bảo hiểm toàn quốc"
  - "Bảo hiểm bình dân"
  - "Thu mua rủi ro — đem cho hạnh phúc"
  - "Tuyển CTV toàn quốc, hỗ trợ đào tạo A–Z"
- **No emoji** in formal/brand layouts. The ★ glyph is occasionally used as a small accent on eyebrows; otherwise rely on the icon set.
- **Punctuation:** prefer the em-dash "—" in taglines; keep sentences short.

---

## VISUAL FOUNDATIONS

**Color — the 60 / 30 / 10 rule.** Green 60% (the dominant surface), White 30% (text-heavy areas), Gold 10% (CTAs & key titles only).

- Primary `#2EBE4B` · Deep `#1A9E35` · Light `#8BC34A` · Gold `#F5A623` · White `#FFFFFF`
- **Text contrast rules (strict):** on green → white **or** gold text; on white → deep-green `#1A9E35` or near-black. **Never gold text on white** (fails contrast).
- Per-output color formula is in the *Color formula by output* table below: green-led banners/standees, white-led office docs, green cover + white content slides.

**Type.** One family (SVN-Gilroy, self-hosted; Montserrat fallback). Weight does the work: ExtraBold/Bold for display & headlines, SemiBold for headings, Regular/Medium for body, Light for captions. Display is large and confident with tight letter-spacing (`-0.02em`); the brand "isn't afraid to take up space."

**Spacing & layout.** 8px base grid. Generous padding, roomy heroes. Standard digital-post layout: logo top-right/left, big headline left/centre, sub-text smaller, **Super Graphic bottom-left**, hotline + website bottom with phone/globe icons.

**Shape language.** Rounded and friendly, never sharp/corporate. Cards use `16–24px` radius; **buttons & badges are pills** (`999px`). Inputs `16px`.

**Backgrounds.** Either flat brand green, clean white, or the **brand gradient** (deep → fresh → light green, `135deg` corner sweep). No photographic textures by default; imagery (when used) is real Vietnamese models — happy, natural, often in light/green attire, holding a phone (tech cue), placed off to one side so they never block the headline.

**The Super Graphic.** The single most important brand device — **mandatory on every piece.** The logo's "X" is detached, repeated, and scaled into a corner *cluster*: dense at the corner, thinning outward. Light-green (or 30–50% green) on dark backgrounds; green at 20–40% opacity on white. Always corner-anchored, never over key content, never reshaped. See the `SuperGraphic` component and its preview.

**Shadows.** Soft and **green-tinted** (`rgba(26,158,53,…)`), low spread — they read as gentle elevation, not drama. Gold CTAs get a warm glow (`--shadow-cta`). Focus rings are green (`--ring-focus`).

**Motion.** Quick and gentle — `140–360ms`, standard/`ease-out` curves. **No harsh bounces.** Hover = brighten (`brightness(1.05)`) or a 4px lift on cards; press = scale to `0.97`. Links underline on hover.

**Borders.** Hairline `1px` neutral borders on white cards; `2px` green for outline buttons and focused inputs.

---

## ICONOGRAPHY

NNX does not ship a proprietary icon font. This system standardises on **[Lucide](https://lucide.dev)** — clean, rounded, consistent-stroke outline icons that match the friendly-modern brand feel. **This is a substitution** (no brand-native set was provided); swap if NNX adopts an official set.

- **Load:** `<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>`, render `<i data-lucide="phone"></i>`, then call `lucide.createIcons()`.
- **Common icons in use:** `phone`, `globe`, `map-pin` (contact); `smartphone`, `clock`, `banknote`, `circle-check-big` (tech proof points); `bike`, `car`, `heart-pulse`, `home`, `plane`, `briefcase` (product categories); `arrow-right` (CTAs).
- **Color:** icons inherit deep-green / white per surface; product-card icons sit in a light-green rounded tile.
- **Emoji:** not used as UI icons. The ★ character may appear as a tiny eyebrow accent.

**Brand assets** (in `assets/`):

- `logos/nnx-logo-dark.png` — original (white background baked in)
- `logos/nnx-logo-dark-transparent.png` — transparent, for light surfaces ✅ preferred
- `logos/nnx-logo-light.png` — white wordmark + gold X, for green surfaces
- `brand/super-graphic-x.png` — the two-tone X mark (extracted from the logo)
- `brand/super-graphic-x-{lightgreen,green,white}.png` — single-tone tints for the Super Graphic
- `brand/color-swatch-reference.png` — original palette reference

---

## INDEX — what's in this system

**Root**

- `styles.css` — global entry point (import list only). Consumers link this.
- `README.md` — this guide.
- `assets/notes/SKILL.from-standalone.md` — Agent-Skill manifest for use in Claude Code.
- `tokens.json` — every token with its usage note; `tokens.css` is compiled from it.

**`tokens/`** — CSS custom properties (imported by `styles.css`)

- `fonts.css` · `colors.css` · `typography.css` · `spacing.css` · `base.css`

**`components/`** — reusable React primitives (namespace `window.DesignSystem_eb0806`)

- `Button`, `Badge`, `Card`, `Input`, `Stat`, `Logo`, `SuperGraphic`, each in `components/<Name>/` with `README.md`, `<Name>.d.ts` and `preview.html`. The bundle is `components/bundle.js`, its stylesheet `components/bundle.css`, its types `components/index.d.ts`. React sources stay in `components/core/` and `components/brand/`.

**`archived/guidelines/`** — the foundation specimen cards, now covered by the Colors, Type and Spacing views, the component previews and the sections below.

**`ui_kits/website/`** — representative `nnx.com.vn` marketing site

- `index.html` composes `Header`, `Hero`, `ProductCards`, `CtaSection`, `Footer`.

**`slides/`** — sample 16:9 deck slides

- `cover.html` (green) · `content.html` (white) · `section.html` (divider).

**`assets/`** — logos, brand marks, palette reference.

## Using the tokens

- Set body copy in `body`, headlines in `h1` to `h4`, and cover or poster headlines in `display-lg`, `display-xl` or `display-2xl`. All use `--font-brand` (SVN-Gilroy).
- On green (`surface-brand`, `surface-brand-deep`) set text in `text-on-brand` or `nnx-gold`. On white (`surface-page`, `surface-card`) set headings in `text-heading-on-light` and body in `text-body`. Never set `nnx-gold` or `gold-500` text on white.
- `text-on-brand` on `nnx-green` measures 2.4:1 and `text-heading-on-light` on white measures 3.5:1. Both stay exact as brand values: use them at 24px or larger (or bold 19px or larger) and set smaller text in `nnx-ink`, `text-strong` or `text-body`.
- Use `cta-bg` with `cta-text` for the one key action per view, with `shadow-cta`. Use `nnx-green` for brand actions.
- Round buttons, chips and badges with `radius-pill`, cards with `radius-md` to `radius-lg`, inputs with `radius-md`. Space with the `space-*` steps on the 8px grid.
- Raise cards with `shadow-sm`, `shadow-md` or `shadow-lg`; focus inputs with `ring-focus`. Fill heroes and covers with `gradient-brand`.
- Pair `success`, `warning` and `danger` with a word or icon, never colour alone. `success` and `danger` are a green and a red: the source values stay exact.
- Put the Super Graphic on every piece, in a corner: `super-graphic-x-lightgreen.png` on dark green, `super-graphic-x-green.png` on white at 20 to 40%.

## Color formula by output

| Output | Approach |
| --- | --- |
| Banner / Poster | Green bg (`nnx-green`), white text, gold accent (`nnx-gold`) |
| Social post | Flexible: green bg, or white bg with green accent |
| Slide deck | Cover green (`nnx-green`), content white (`nnx-white`) |
| Office docs | White-led, green and gold accents |
| Standee / Billboard | Full green, bold white text |


---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.DesignSystem_eb0806` (7 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="DesignSystem_eb0806.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens and fonts — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers, and fonts as “Fonts” below says.

Fonts: `tokens.css` loads each font from its file, by path.

- **Design canvas:** copy `fonts/SVN-Gilroy_Light.otf`, `fonts/SVN-Gilroy_Light_Italic.otf`, `fonts/SVN-Gilroy_Regular.otf`, `fonts/SVN-Gilroy_Medium.otf`, `fonts/SVN-Gilroy_Medium_Italic.otf`, `fonts/SVN-Gilroy_SemiBold.otf`, `fonts/SVN-Gilroy_SemiBold_Italic.otf`, `fonts/SVN-Gilroy_Bold.otf`, `fonts/SVN-Gilroy_Bold_Italic.otf`, `fonts/SVN-Gilroy_XBold.otf`, `fonts/SVN-Gilroy_XBold_Italic.otf` and `fonts/SVN-Gilroy_Heavy.otf` to the same paths under the canvas’s `project/ds/<folder>/` (`<folder>` is the folder you install this system under; `fonts/SVN-Gilroy_Light.otf` lands on `project/ds/<folder>/fonts/SVN-Gilroy_Light.otf`), in the same call that installs this system; the copy of `tokens.css` that each artboard links loads them from there. If the install’s reply leaves a font out, bring that font in as for any other page.
- **Slides deck:** for each family you use in the deck (`faces` holds at most the number of typefaces Slides’ `deck-files.md` gives), install its file with the system and name the path it lands on as that family’s `src` in `project/deck.json` `faces`, under the key in the Slides column. A deck takes a font as a file only under the rule in Slides’ `fonts.md` (no space or leading underscore in its path, for two): any other font, or one kept by id, is uploaded as `fonts.md` says.
- **Any other page:** one file per family is enough (below: the upright face nearest regular weight; bold and italic synthesize). Fetch it as the fetch column says (Artifact tool `read`, that id or path as `path`), upload it as an asset (`publish`, `file_path`, `asset:true`) and declare it with an `@font-face { font-family: "<family>"; src: url(<uploaded>) }` rule.

| family | file | fetch | CSS | Slides `faces` key |
| --- | --- | --- | --- | --- |
| SVN-Gilroy | `fonts/SVN-Gilroy_Regular.otf` (weight 400) | `read` the file with `project/` in front | `var(--font-brand)` | `svn-gilroy` |

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`; stored assets and their paths: `api/assets/<Group>.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` and `assets/<Group>/README.md` are the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, border, palette, type, spacing, radius, shadow, gradient, duration, easing, weight, leading, tracking, fontsize. (18.0k)

**Icons and assets**

- `api/assets/backgrounds.md` — 1 file, by path. (0.4k)
- `api/assets/brand.md` — 8 files, by path. (1.7k)
- `api/assets/logos.md` — 3 files, by path. (1.0k)

**Guidelines** (the rest of this brand book, a file each)

- `uploads/Brochure Sức khỏe EZ247 nội dung thiết kế 12 slide.md`

**Components** (`api/components/<Comp>.md`, 7)

- **Brand**: `Logo` — NNX logo lockup · `SuperGraphic` — Mandatory NNX brand decoration — the X-mark repeated into a corner cluster (dense at corner, sparse outward)
- **Display**: `Badge` — Small pill label for status, category, or marketing highlights (e.g · `Stat` — Big metric + label for NNX tech proof points
- **Actions**: `Button` — Primary interactive control for NNX — gold CTA fill for the one key action, solid green for brand actions, outline/ghost for secondary
- **Surfaces**: `Card` — Rounded surface container — white with a soft green-tinted shadow by default; green tones for feature/hero cards
- **Forms**: `Input` — Text field with optional label, helper text, and error state
