/* @ds-bundle: {"format":4,"namespace":"DesignSystem_eb0806","components":[{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"SuperGraphic","sourcePath":"components/brand/SuperGraphic.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"}],"sourceHashes":{"components/brand/Logo.jsx":"f25062651ab9","components/brand/SuperGraphic.jsx":"2ed94e073d4c","components/core/Badge.jsx":"bb5c0e060268","components/core/Button.jsx":"c0f8a2fdfa66","components/core/Card.jsx":"866b7fcbe595","components/core/Input.jsx":"2790b7fb40a7","components/core/Stat.jsx":"0d744c993249","ui_kits/website/CtaSection.jsx":"389dcfd65ee1","ui_kits/website/Footer.jsx":"5a40fd64c669","ui_kits/website/Header.jsx":"976f9ca0bef5","ui_kits/website/Hero.jsx":"e9547bd4af0d","ui_kits/website/ProductCards.jsx":"874a0c8b68a4"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.DesignSystem_eb0806 = window.DesignSystem_eb0806 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NNX logo lockup. Brand asset is a PNG — pass `src` pointing at the copied
 * logo file (dark for light surfaces, light for green surfaces).
 */
function Logo({
  variant = 'dark',
  // 'dark' (for light bg) | 'light' (for green bg)
  src,
  // optional explicit override
  height = 48,
  alt = 'NNX Insurance',
  style = {},
  ...rest
}) {
  // Default relative paths assume assets/ sits beside the design-system root.
  const defaults = {
    dark: 'assets/logos/nnx-logo-dark-transparent.png',
    light: 'assets/logos/nnx-logo-light.png'
  };
  return /*#__PURE__*/React.createElement("img", _extends({
    src: src || defaults[variant],
    alt: alt,
    style: {
      height: typeof height === 'number' ? `${height}px` : height,
      width: 'auto',
      display: 'block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/SuperGraphic.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NNX Super Graphic — the X-mark repeated into a corner cluster: dense at the
 * corner, sparse outward. Mandatory brand decoration. Renders an absolutely
 * positioned layer; place inside a `position:relative` container.
 */
function SuperGraphic({
  corner = 'bottom-left',
  // 'bottom-left' | 'top-right' | 'bottom-right' | 'top-left'
  tone = 'light',
  // 'light' (light-green, for dark bg) | 'green' | 'white'
  xSrc,
  // explicit asset url for the tinted X png
  size = 220,
  // px of the largest X
  baseOpacity = 0.9,
  style = {},
  ...rest
}) {
  const defaults = {
    light: 'assets/brand/super-graphic-x-lightgreen.png',
    green: 'assets/brand/super-graphic-x-green.png',
    white: 'assets/brand/super-graphic-x-white.png'
  };
  const url = xSrc || defaults[tone];

  // Three Xs: large/dense → small/sparse, fanning out from the corner.
  const cluster = [{
    s: 1.0,
    off: -0.18,
    op: baseOpacity
  }, {
    s: 0.62,
    off: 0.42,
    op: baseOpacity * 0.55
  }, {
    s: 0.38,
    off: 0.92,
    op: baseOpacity * 0.32
  }];
  const vertical = corner.startsWith('top') ? 'top' : 'bottom';
  const horizontal = corner.endsWith('left') ? 'left' : 'right';
  return /*#__PURE__*/React.createElement("div", _extends({
    "aria-hidden": "true",
    style: {
      position: 'absolute',
      [vertical]: 0,
      [horizontal]: 0,
      width: size * 2.2,
      height: size * 2.2,
      pointerEvents: 'none',
      overflow: 'hidden',
      ...style
    }
  }, rest), cluster.map((c, i) => /*#__PURE__*/React.createElement("img", {
    key: i,
    src: url,
    alt: "",
    style: {
      position: 'absolute',
      [vertical]: `${c.off * size}px`,
      [horizontal]: `${c.off * size}px`,
      width: `${c.s * size}px`,
      height: 'auto',
      opacity: c.op
    }
  })));
}
Object.assign(__ds_scope, { SuperGraphic });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/SuperGraphic.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** NNX status / category pill. */
function Badge({
  variant = 'green',
  // 'green' | 'gold' | 'deep' | 'neutral' | 'soft'
  size = 'md',
  // 'sm' | 'md'
  children,
  style = {},
  ...rest
}) {
  const variants = {
    green: {
      background: 'var(--nnx-green)',
      color: '#fff'
    },
    gold: {
      background: 'var(--nnx-gold)',
      color: 'var(--grey-900)'
    },
    deep: {
      background: 'var(--nnx-green-deep)',
      color: '#fff'
    },
    soft: {
      background: 'var(--green-100)',
      color: 'var(--nnx-green-deep)'
    },
    neutral: {
      background: 'var(--grey-100)',
      color: 'var(--grey-700)'
    }
  };
  const sizes = {
    sm: {
      padding: '3px 10px',
      fontSize: '11px'
    },
    md: {
      padding: '5px 14px',
      fontSize: 'var(--fs-body-sm)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '5px',
      fontFamily: 'var(--font-brand)',
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1.2,
      letterSpacing: '0.02em',
      borderRadius: 'var(--radius-pill)',
      whiteSpace: 'nowrap',
      ...sizes[size],
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * NNX Button — primary actions use the gold CTA fill; brand actions use
 * solid green. Pill-shaped by brand default.
 */
function Button({
  variant = 'cta',
  // 'cta' | 'primary' | 'outline' | 'ghost'
  size = 'md',
  // 'sm' | 'md' | 'lg'
  pill = true,
  fullWidth = false,
  leadingIcon = null,
  trailingIcon = null,
  disabled = false,
  children,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: '8px 16px',
      fontSize: 'var(--fs-body-sm)',
      gap: '6px'
    },
    md: {
      padding: '12px 24px',
      fontSize: 'var(--fs-body)',
      gap: '8px'
    },
    lg: {
      padding: '16px 32px',
      fontSize: 'var(--fs-body-lg)',
      gap: '10px'
    }
  };
  const variants = {
    cta: {
      background: 'var(--cta-bg)',
      color: 'var(--cta-text)',
      border: '2px solid transparent',
      boxShadow: 'var(--shadow-cta)'
    },
    primary: {
      background: 'var(--nnx-green)',
      color: 'var(--text-on-brand)',
      border: '2px solid transparent',
      boxShadow: 'var(--shadow-sm)'
    },
    outline: {
      background: 'transparent',
      color: 'var(--nnx-green-deep)',
      border: '2px solid var(--nnx-green)',
      boxShadow: 'none'
    },
    ghost: {
      background: 'transparent',
      color: 'var(--nnx-green-deep)',
      border: '2px solid transparent',
      boxShadow: 'none'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: sizes[size].gap,
      padding: sizes[size].padding,
      fontSize: sizes[size].fontSize,
      fontFamily: 'var(--font-brand)',
      fontWeight: 'var(--fw-bold)',
      lineHeight: 1,
      letterSpacing: '0.01em',
      borderRadius: pill ? 'var(--radius-pill)' : 'var(--radius-md)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
      width: fullWidth ? '100%' : 'auto',
      transition: 'transform var(--dur-fast) var(--ease-standard), filter var(--dur-fast) var(--ease-standard)',
      ...variants[variant],
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.97)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'scale(1)';
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = 'brightness(1.05)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.filter = 'none';
      e.currentTarget.style.transform = 'scale(1)';
    }
  }, rest), leadingIcon, children, trailingIcon);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** NNX surface card. White by default; `tone="brand"` for green hero cards. */
function Card({
  tone = 'plain',
  // 'plain' | 'soft' | 'brand' | 'deep'
  elevation = 'sm',
  // 'none' | 'sm' | 'md' | 'lg'
  padding = 'lg',
  // 'sm' | 'md' | 'lg'
  radius = 'lg',
  // 'sm' | 'md' | 'lg' | 'xl'
  children,
  style = {},
  ...rest
}) {
  const tones = {
    plain: {
      background: 'var(--surface-card)',
      color: 'var(--text-body)',
      border: '1px solid var(--border-subtle)'
    },
    soft: {
      background: 'var(--green-050)',
      color: 'var(--text-body)',
      border: '1px solid var(--green-100)'
    },
    brand: {
      background: 'var(--nnx-green)',
      color: 'var(--text-on-brand)',
      border: '1px solid transparent'
    },
    deep: {
      background: 'var(--gradient-brand)',
      color: 'var(--text-on-brand)',
      border: '1px solid transparent'
    }
  };
  const pads = {
    sm: 'var(--space-4)',
    md: 'var(--space-6)',
    lg: 'var(--space-8)'
  };
  const elevs = {
    none: 'none',
    sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)'
  };
  const radii = {
    sm: 'var(--radius-sm)',
    md: 'var(--radius-md)',
    lg: 'var(--radius-lg)',
    xl: 'var(--radius-xl)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: radii[radius],
      padding: pads[padding],
      boxShadow: elevs[elevation],
      fontFamily: 'var(--font-brand)',
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** NNX text input with optional label & helper. */
function Input({
  label,
  helper,
  error,
  leadingIcon = null,
  id,
  style = {},
  containerStyle = {},
  ...rest
}) {
  const inputId = id || (label ? `nnx-in-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? 'var(--danger)' : focus ? 'var(--nnx-green)' : 'var(--border-strong)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      fontFamily: 'var(--font-brand)',
      ...containerStyle
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontSize: 'var(--fs-body-sm)',
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      background: '#fff',
      border: `2px solid ${borderColor}`,
      borderRadius: 'var(--radius-md)',
      padding: '0 14px',
      transition: 'border-color var(--dur-fast) var(--ease-standard)',
      boxShadow: focus ? 'var(--ring-focus)' : 'none'
    }
  }, leadingIcon, /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    onFocus: e => {
      setFocus(true);
      rest.onFocus && rest.onFocus(e);
    },
    onBlur: e => {
      setFocus(false);
      rest.onBlur && rest.onBlur(e);
    },
    style: {
      flex: 1,
      border: 'none',
      outline: 'none',
      background: 'transparent',
      fontFamily: 'var(--font-brand)',
      fontSize: 'var(--fs-body)',
      color: 'var(--text-strong)',
      padding: '12px 0',
      ...style
    }
  }, rest))), (helper || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-caption)',
      color: error ? 'var(--danger)' : 'var(--text-muted)'
    }
  }, error || helper));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** NNX stat / metric highlight — big number + label. Used for tech proof points. */
function Stat({
  value,
  label,
  tone = 'green',
  // 'green' | 'gold' | 'onBrand'
  align = 'left',
  style = {},
  ...rest
}) {
  const colors = {
    green: {
      num: 'var(--nnx-green-deep)',
      lab: 'var(--text-muted)'
    },
    gold: {
      num: 'var(--gold-600)',
      lab: 'var(--text-muted)'
    },
    onBrand: {
      num: '#fff',
      lab: 'rgba(255,255,255,0.85)'
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: align,
      fontFamily: 'var(--font-brand)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-display-lg)',
      fontWeight: 'var(--fw-extrabold)',
      lineHeight: 1,
      letterSpacing: 'var(--ls-tight)',
      color: colors[tone].num
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 'var(--fs-body-sm)',
      fontWeight: 'var(--fw-medium)',
      marginTop: '8px',
      color: colors[tone].lab
    }
  }, label));
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CtaSection.jsx
try { (() => {
/* global React */
const {
  Button,
  SuperGraphic,
  Input
} = window.DesignSystem_eb0806;
function CtaSection() {
  const points = ['Hỗ trợ đào tạo A–Z', 'Thu nhập không giới hạn', 'Làm việc 100% online'];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-sunken)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-xl)',
      margin: '0 auto',
      padding: '80px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--nnx-green-deep)',
      borderRadius: 'var(--radius-xl)',
      padding: '64px 56px',
      color: '#fff',
      display: 'grid',
      gridTemplateColumns: '1.2fr 0.8fr',
      gap: 'var(--space-12)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(SuperGraphic, {
    corner: "top-right",
    tone: "light",
    size: 260,
    baseOpacity: 0.35,
    xSrc: "../../assets/brand/super-graphic-x-lightgreen.png"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nnx-eyebrow",
    style: {
      color: 'var(--nnx-gold)',
      marginBottom: 'var(--space-3)'
    }
  }, "Tuy\u1EC3n CTV to\xE0n qu\u1ED1c"), /*#__PURE__*/React.createElement("h2", {
    style: {
      color: '#fff',
      fontSize: 'var(--fs-display-lg)',
      margin: '0 0 var(--space-5)',
      lineHeight: 1.1
    }
  }, "Tr\u1EDF th\xE0nh \u0111\u1ED1i t\xE1c ph\xE2n ph\u1ED1i c\u1EE7a NNX"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, points.map(p => /*#__PURE__*/React.createElement("div", {
    key: p,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      fontSize: 'var(--fs-body-lg)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "circle-check-big",
    style: {
      width: 22,
      height: 22,
      color: 'var(--nnx-gold)'
    }
  }), p)))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-6)',
      boxShadow: 'var(--shadow-lg)'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: '0 0 var(--space-4)'
    }
  }, "\u0110\u0103ng k\xFD t\u01B0 v\u1EA5n"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-4)'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "H\u1ECD v\xE0 t\xEAn",
    placeholder: "Nguy\u1EC5n V\u0103n A"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "S\u1ED1 \u0111i\u1EC7n tho\u1EA1i",
    placeholder: "098 742 58 18"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    fullWidth: true,
    size: "lg"
  }, "\u0110\u0103ng k\xFD ngay"))))));
}
window.CtaSection = CtaSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CtaSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Footer.jsx
try { (() => {
/* global React */
const {
  Logo
} = window.DesignSystem_eb0806;
function Footer() {
  const cols = [{
    h: 'Sản phẩm',
    items: ['Xe máy', 'Ô tô', 'Sức khỏe', 'Nhà ở', 'Du lịch']
  }, {
    h: 'Công ty',
    items: ['Về NNX', 'Tuyển dụng', 'Tuyển CTV', 'Tin tức']
  }, {
    h: 'Hỗ trợ',
    items: ['Bồi thường', 'Câu hỏi thường gặp', 'Điều khoản', 'Bảo mật']
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--grey-900)',
      color: 'rgba(255,255,255,0.75)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-xl)',
      margin: '0 auto',
      padding: '64px 32px 40px',
      display: 'grid',
      gridTemplateColumns: '1.4fr 1fr 1fr 1fr',
      gap: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Logo, {
    variant: "light",
    height: 40,
    src: "../../assets/logos/nnx-logo-light.png"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 'var(--space-5) 0 var(--space-4)',
      fontSize: 'var(--fs-body-sm)',
      lineHeight: 'var(--lh-relaxed)',
      maxWidth: 280
    }
  }, "H\u1EC7 th\u1ED1ng ph\xE2n ph\u1ED1i b\u1EA3o hi\u1EC3m to\xE0n qu\u1ED1c. Thu mua r\u1EE7i ro \u2014 \u0111em cho h\u1EA1nh ph\xFAc."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      fontSize: 'var(--fs-body-sm)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "phone",
    style: {
      width: 16,
      height: 16,
      color: 'var(--nnx-green-light)'
    }
  }), " 098.742.58.18 \xB7 1900 9129"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "globe",
    style: {
      width: 16,
      height: 16,
      color: 'var(--nnx-green-light)'
    }
  }), " nnx.com.vn"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "map-pin",
    style: {
      width: 16,
      height: 16,
      color: 'var(--nnx-green-light)',
      marginTop: 2
    }
  }), "T\u1EA7ng 6, G-Group Tower, 05 Nguy\u1EC5n Th\u1ECB Du\u1EC7, Y\xEAn H\xF2a, H\xE0 N\u1ED9i"))), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h
  }, /*#__PURE__*/React.createElement("h4", {
    style: {
      color: '#fff',
      margin: '0 0 var(--space-4)',
      fontSize: 'var(--fs-body)'
    }
  }, c.h), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)'
    }
  }, c.items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      color: 'rgba(255,255,255,0.7)',
      textDecoration: 'none',
      fontSize: 'var(--fs-body-sm)'
    }
  }, i)))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,0.12)',
      padding: '20px 32px',
      maxWidth: 'var(--container-xl)',
      margin: '0 auto',
      fontSize: 'var(--fs-caption)',
      color: 'rgba(255,255,255,0.5)',
      textAlign: 'center'
    }
  }, "\xA9 2026 C\xF4ng ty C\u1ED5 ph\u1EA7n C\xF4ng ngh\u1EC7 Ng\xF4i Nh\xE0 Xanh (NNX Insurance). \u0110\xE3 \u0111\u0103ng k\xFD b\u1EA3n quy\u1EC1n."));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
/* global React */
const {
  Logo,
  Button
} = window.DesignSystem_eb0806;
function Header() {
  const links = ['Sản phẩm', 'Bồi thường', 'Tuyển CTV', 'Về NNX'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid var(--border-subtle)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-xl)',
      margin: '0 auto',
      padding: '14px 32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "dark",
    height: 40,
    src: "../../assets/logos/nnx-logo-dark-transparent.png"
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--space-8)'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontSize: 'var(--fs-body-sm)',
      fontWeight: 'var(--fw-semibold)',
      color: 'var(--text-body)',
      textDecoration: 'none'
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "tel:19009129",
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      fontWeight: 'var(--fw-bold)',
      color: 'var(--nnx-green-deep)',
      fontSize: 'var(--fs-body-sm)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "phone",
    style: {
      width: 16,
      height: 16
    }
  }), " 1900 9129"), /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    size: "sm"
  }, "Mua b\u1EA3o hi\u1EC3m"))));
}
window.Header = Header;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
/* global React */
const {
  Button,
  Badge,
  Stat,
  SuperGraphic
} = window.DesignSystem_eb0806;
function Hero() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'var(--gradient-brand)',
      color: '#fff'
    }
  }, /*#__PURE__*/React.createElement(SuperGraphic, {
    corner: "bottom-left",
    tone: "light",
    size: 300,
    baseOpacity: 0.4,
    xSrc: "../../assets/brand/super-graphic-x-lightgreen.png"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      maxWidth: 'var(--container-xl)',
      margin: '0 auto',
      padding: '96px 32px',
      display: 'grid',
      gridTemplateColumns: '1.1fr 0.9fr',
      gap: 'var(--space-12)',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Badge, {
    variant: "gold",
    style: {
      marginBottom: 'var(--space-5)'
    }
  }, "\u2605 Insurtech \xB7 100% Online"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--fs-display-xl)',
      fontWeight: 'var(--fw-extrabold)',
      lineHeight: 1.05,
      letterSpacing: 'var(--ls-tight)',
      color: '#fff',
      margin: '0 0 var(--space-5)'
    }
  }, "B\u1EA3o hi\u1EC3m b\xECnh d\xE2n", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--nnx-gold)'
    }
  }, "cho m\u1ECDi gia \u0111\xECnh Vi\u1EC7t")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 'var(--lh-relaxed)',
      color: 'rgba(255,255,255,0.9)',
      maxWidth: 480,
      margin: '0 0 var(--space-8)'
    }
  }, "Thu mua r\u1EE7i ro \u2014 \u0111em cho h\u1EA1nh ph\xFAc. N\u1ED9p h\u1ED3 s\u01A1 qua app, x\u1EED l\xFD trong 24h, b\u1ED3i th\u01B0\u1EDDng ch\u1EC9 60 ph\xFAt."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-3)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "cta",
    size: "lg",
    trailingIcon: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-right",
      style: {
        width: 18,
        height: 18
      }
    })
  }, "Mua b\u1EA3o hi\u1EC3m ngay"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    size: "lg",
    style: {
      color: '#fff',
      border: '2px solid rgba(255,255,255,0.4)'
    }
  }, "T\u01B0 v\u1EA5n mi\u1EC5n ph\xED")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--space-12)',
      marginTop: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement(Stat, {
    value: "60'",
    label: "Cam k\u1EBFt b\u1ED3i th\u01B0\u1EDDng",
    tone: "onBrand"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "24h",
    label: "X\u1EED l\xFD h\u1ED3 s\u01A1",
    tone: "onBrand"
  }), /*#__PURE__*/React.createElement(Stat, {
    value: "63",
    label: "T\u1EC9nh th\xE0nh ph\u1EE7 s\xF3ng",
    tone: "onBrand"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      maxWidth: 380,
      aspectRatio: '4/5',
      background: 'rgba(255,255,255,0.12)',
      border: '1px solid rgba(255,255,255,0.25)',
      borderRadius: 'var(--radius-xl)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 14,
      color: 'rgba(255,255,255,0.85)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": "smartphone",
    style: {
      width: 64,
      height: 64
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 'var(--fw-semibold)'
    }
  }, "\u1EA2nh ng\u01B0\u1EDDi m\u1EABu / app NNX"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 'var(--fs-body-sm)',
      opacity: 0.8
    }
  }, "Thay b\u1EB1ng \u1EA3nh th\u1EADt khi c\xF3")))));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ProductCards.jsx
try { (() => {
/* global React */
const {
  Card,
  Button,
  Badge
} = window.DesignSystem_eb0806;
const PRODUCTS = [{
  icon: 'bike',
  name: 'Bảo hiểm xe máy',
  desc: 'Bắt buộc & tự nguyện. Bồi thường tai nạn, cháy nổ chỉ trong 60 phút.',
  price: 'Từ 66.000đ',
  tag: 'Bán chạy'
}, {
  icon: 'car',
  name: 'Bảo hiểm ô tô',
  desc: 'Vật chất xe, TNDS bắt buộc. Cứu hộ 24/7 toàn quốc.',
  price: 'Từ 480.000đ',
  tag: null
}, {
  icon: 'heart-pulse',
  name: 'Bảo hiểm sức khỏe',
  desc: 'Chăm sóc y tế, nằm viện, tai nạn cho cả gia đình.',
  price: 'Từ 300.000đ',
  tag: 'Phổ biến'
}, {
  icon: 'home',
  name: 'Bảo hiểm nhà ở',
  desc: 'Cháy nổ, thiên tai, trộm cắp. An tâm cho tổ ấm.',
  price: 'Từ 150.000đ',
  tag: null
}, {
  icon: 'plane',
  name: 'Bảo hiểm du lịch',
  desc: 'Trong nước & quốc tế. Chi trả y tế, trễ chuyến, mất hành lý.',
  price: 'Từ 35.000đ',
  tag: null
}, {
  icon: 'briefcase',
  name: 'Bảo hiểm doanh nghiệp',
  desc: 'Tài sản, trách nhiệm, con người cho doanh nghiệp SME.',
  price: 'Liên hệ',
  tag: null
}];
function ProductCard({
  p
}) {
  return /*#__PURE__*/React.createElement(Card, {
    tone: "plain",
    elevation: "sm",
    radius: "lg",
    padding: "md",
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-3)',
      transition: 'transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 52,
      height: 52,
      borderRadius: 'var(--radius-md)',
      background: 'var(--green-100)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--nnx-green-deep)'
    }
  }, /*#__PURE__*/React.createElement("i", {
    "data-lucide": p.icon,
    style: {
      width: 26,
      height: 26
    }
  })), p.tag && /*#__PURE__*/React.createElement(Badge, {
    variant: "gold",
    size: "sm"
  }, p.tag)), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-h3)'
    }
  }, p.name), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-body)',
      flex: 1
    }
  }, p.desc), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 'var(--space-2)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 'var(--fw-extrabold)',
      color: 'var(--nnx-green-deep)',
      fontSize: 'var(--fs-body-lg)'
    }
  }, p.price), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "sm"
  }, "Xem chi ti\u1EBFt")));
}
function ProductCards() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--surface-page)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-xl)',
      margin: '0 auto',
      padding: '96px 32px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 'var(--space-12)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "nnx-eyebrow",
    style: {
      marginBottom: 'var(--space-3)'
    }
  }, "S\u1EA3n ph\u1EA9m b\u1EA3o hi\u1EC3m"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: 'var(--fs-display-lg)',
      margin: '0 0 var(--space-3)'
    }
  }, "Ch\u1ECDn g\xF3i ph\xF9 h\u1EE3p v\u1EDBi b\u1EA1n"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'var(--fs-body-lg)',
      color: 'var(--text-muted)',
      margin: 0
    }
  }, "H\u01A1n 30 s\u1EA3n ph\u1EA9m b\u1EA3o hi\u1EC3m phi nh\xE2n th\u1ECD, mua online trong 2 ph\xFAt.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--space-6)'
    }
  }, PRODUCTS.map(p => /*#__PURE__*/React.createElement(ProductCard, {
    key: p.name,
    p: p
  })))));
}
window.ProductCards = ProductCards;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ProductCards.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.SuperGraphic = __ds_scope.SuperGraphic;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Stat = __ds_scope.Stat;

})();
