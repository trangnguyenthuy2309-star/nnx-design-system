Primary interactive control for NNX — gold CTA fill for the one key action, solid green for brand actions, outline/ghost for secondary. Pill-shaped by default.

```jsx
<Button variant="cta" size="lg">Mua bảo hiểm ngay</Button>
<Button variant="primary">Tìm hiểu thêm</Button>
<Button variant="outline">Liên hệ</Button>
<Button variant="ghost" size="sm">Bỏ qua</Button>
```

Variants: `cta` (gold, dark text — use once per view), `primary` (green), `outline`, `ghost`.
Sizes: `sm` / `md` / `lg`. Props: `pill`, `fullWidth`, `leadingIcon`, `trailingIcon`, `disabled`.
Hover brightens; press scales to 0.97. Never put a gold CTA on a busy gold/white area where contrast drops.
