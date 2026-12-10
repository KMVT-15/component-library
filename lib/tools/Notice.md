# Notice

A message about the page or a form: an error, a warning, a success, or a note.

## Parts

| Part     | Element | Children                              |
| -------- | ------- | ------------------------------------- |
| `Notice` | `<div>` | The message as text, or a few `<p>`s. |

## Props

| Prop   | Values                                                  | Default     | Does                        |
| ------ | ------------------------------------------------------- | ----------- | --------------------------- |
| `tone` | `"neutral"` `"info"` `"success"` `"warning"` `"danger"` | `"neutral"` | What kind of message it is. |

It also takes the standard props of a `<div>`.

## Look

- A light tint of the tone's color with a 4px bar of the full color along the left edge. The text is always ink, so it's readable at any size.
- `neutral` is gray, `info` blue, `success` green, `warning` yellow and `danger` red.
- Paragraphs inside it are 8px apart.

## Examples

```tsx
<Notice tone="danger">Couldn't reach Cloudflare. Try again in a minute.</Notice>
```

```tsx
<Notice tone="warning">
    Saving makes this a production: the dashboard will expect someone there at
    this time.
</Notice>
```

## Accessibility

- `danger` notices have `role="alert"`, so screen readers announce them right away. The others have `role="status"`, announced when they change. Pass `role` to override it.
- Render a notice only when there's something to say, rather than an empty one.
- Color isn't the only signal: say what happened in the text, like "Couldn't save".
