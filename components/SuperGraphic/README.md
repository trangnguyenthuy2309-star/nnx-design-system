Mandatory NNX brand decoration — the X-mark repeated into a corner cluster (dense at corner, sparse outward). Appears on every NNX piece.

```jsx
<div style={{ position:'relative', overflow:'hidden' }}>
  …content…
  <SuperGraphic corner="bottom-left" tone="light" size={240} xSrc="assets/brand/super-graphic-x-lightgreen.png" />
</div>
```

`tone`: `light` (on green/dark bg), `green` (on white, keep faint), `white`. Always corner-anchored, never over key content. Pass `xSrc` to your copied tinted-X asset.
