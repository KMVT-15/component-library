# Link

A text link: blue and underlined.

## Parts

| Part   | Element | Children       |
| ------ | ------- | -------------- |
| `Link` | `<a>`   | The link text. |

## Props

No props of its own. It takes the standard props of an `<a>`.

## Look

- Blue with a 1px underline 3px below the text. The underline thickens to 2px on hover.
- The focus ring is a 2px blue outline.

## Examples

```tsx
<Link href="/log">Full log</Link>
```

## Accessibility

- Write link text that says where it goes, not "click here".
- For an action on the page, use a `Button` with `variant="text"` instead.
