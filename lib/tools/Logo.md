# Logo

The KMVT 15 logo as inline SVG, drawn from the brand guide's artwork. Use it instead of an image file, so tools don't need to copy the logo.

## Parts

| Part   | Element | Children |
| ------ | ------- | -------- |
| `Logo` | `<svg>` | None.    |

## Props

| Prop         | Values                  | Default        | Does                                                          |
| ------------ | ----------------------- | -------------- | ------------------------------------------------------------- |
| `variant`    | `"horizontal"` `"icon"` | `"horizontal"` | `horizontal` is the mark and "mvt". `icon` is the mark alone. |
| `aria-label` | string                  | `"KMVT 15"`    | The name screen readers read.                                 |

It also takes the standard props of an `<svg>`.

## Look

- Purple and 32px tall by default. The width follows from the height.
- It's drawn in the current text color, so `className` or `style` can change its color to blue, green, white or black, and its height to anything.
- Keep clear space around it the size of one of the mark's four squares. Never stretch or crop it.

## Examples

```tsx
<Logo />
```

The mark alone, white on a purple panel:

```tsx
<Logo variant="icon" style={{ color: "var(--kmvt-white)", height: "3rem" }} />
```

## Accessibility

- It's an image named "KMVT 15". Inside a link that already has a name, set `aria-hidden="true"` on it, as `Header.Logo` does.
