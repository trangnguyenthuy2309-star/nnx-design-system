Text field with optional label, helper text, and error state. Green focus ring matches the brand.

```jsx
<Input label="Số điện thoại" placeholder="098 742 58 18" helper="Chúng tôi sẽ gọi lại trong 24h" />
<Input label="Email" error="Email không hợp lệ" />
```

Props: `label`, `helper`, `error` (red state, overrides helper), `leadingIcon`, plus all native input props.
