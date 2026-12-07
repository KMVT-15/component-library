# Paragraph

A paragraph of body text. Use the small size for meta such as dates, credits and fine print.

## Parts

| Part        | Element | Children                                              |
| ----------- | ------- | ----------------------------------------------------- |
| `Paragraph` | `<p>`   | Text and inline elements: `Link`, `<strong>`, `<em>`. |

## Props

| Prop   | Values             | Default  | Does                                                                                                                |
| ------ | ------------------ | -------- | ------------------------------------------------------------------------------------------------------------------- |
| `size` | `"body"` `"small"` | `"body"` | `body` inherits the body type from `Segment` or `Prose`. `small` is 0.875rem, line height 1.45, in the muted color. |

Also takes the standard props of a `<p>`.

## Theme behavior

- Body text takes the theme's text color.
- Small text takes `--muted`: muted gray on white, ink on light (gray is too faint there), white on purple, blue and green.
- `<strong>` inside any themed area is weight 500, not bold. The Adobe Fonts kit doesn't load a bold Futura.
- Lines are balanced with `text-wrap: pretty` to avoid a single word on the last line.

## Examples

```tsx
<Paragraph>
    Classes run every <strong>Tuesday and Thursday</strong>.{" "}
    <Link href="/classes">See the schedule</Link>.
</Paragraph>
```

```tsx
<Paragraph size="small">Updated December 7, 2026</Paragraph>
```

## Sanity mapping

Rich text blocks with style `normal`. `size="small"` has no Sanity style yet.

## Accessibility

- Don't use a Paragraph as a heading. Use `Heading`, so the page outline stays right.
- Small text is meant for meta, not for anything people must read to use the page.
