---
name: nnx-design
description: Use this skill to generate well-branded interfaces and assets for NNX Insurance (Ngôi Nhà Xanh — bảo hiểm phi nhân thọ), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick brand facts
- **Colors (60/30/10):** Green `#2EBE4B` (60%), White (30%), Gold `#F5A623` (10% — CTA only). Deep `#1A9E35`, Light `#8BC34A`.
- **Contrast rule:** on green → white/gold text; on white → deep-green/black. **Never gold on white.**
- **Font:** SVN-Gilroy (self-hosted in `fonts/`; Montserrat CDN fallback).
- **Super Graphic:** the logo "X" repeated into a corner cluster — mandatory on every piece.
- **Voice:** Vietnamese, warm, plain-spoken, family-oriented; lead with tech proof points (60 phút, 24h, 100% online). No emoji.
- **Tokens:** link `styles.css`. Components: `window.DesignSystem_eb0806` (Button, Badge, Card, Input, Stat, Logo, SuperGraphic).
