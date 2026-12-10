# Badge

A small status label: Staffed, Late, New, Checked in.

## Parts

| Part    | Element  | Children                  |
| ------- | -------- | ------------------------- |
| `Badge` | `<span>` | One or two words of text. |

## Props

| Prop   | Values                                                  | Default     | Does                       |
| ------ | ------------------------------------------------------- | ----------- | -------------------------- |
| `tone` | `"neutral"` `"info"` `"success"` `"warning"` `"danger"` | `"neutral"` | What kind of status it is. |

It also takes the standard props of a `<span>`.

## Look

- A light tint of the tone's color with ink text in Brandon Grotesque 700 at 13px, 4px corners, and a 6px dot of the tone's full color before the text.
- The text is ink, not the tone's color, because green and yellow text on their tints is too faint to read at this size.
- It never wraps, and sits on the text's baseline inside an `Item.Title` or a table cell.

## Examples

```tsx
<Badge tone="success">Checked in</Badge>
```

```tsx
<Badge tone="warning" title="First time this IP has been used here">
    New
</Badge>
```

## Accessibility

- The dot is decoration. The badge's words carry the meaning, so make them say the status, not just "!".
- A `title` shows on hover only. Don't put anything there that someone needs to know.
