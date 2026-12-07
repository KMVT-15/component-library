# Quote

A block quotation, set off by a 3px rule on its left in the theme's heading color.

## Parts

| Part    | Element        | Children                                                  |
| ------- | -------------- | --------------------------------------------------------- |
| `Quote` | `<blockquote>` | The quoted text: plain text, or one or more `Paragraph`s. |

## Props

No props of its own. Takes the standard props of a `<blockquote>`, including `cite` for the source URL.

## Theme behavior

- The rule takes `--heading`: purple on white and light, white on purple, blue and green.
- The text takes the theme's text color, at body size.
- Removes the browser's default side indent.

## Examples

```tsx
<Quote>Community media is how a city talks to itself.</Quote>
```

A longer quote with a source:

```tsx
<Quote cite="https://example.org/interview">
    <Paragraph>We started with one camera and a borrowed room.</Paragraph>
    <Paragraph>Forty years later the whole city has a voice.</Paragraph>
</Quote>
```

## Sanity mapping

Rich text blocks with style `blockquote`. Each Sanity blockquote is one paragraph, so its text goes straight inside the `Quote`.

## Accessibility

- Use it only for quoted material, not to make text stand out.
- There's no attribution part yet. To name the speaker, wrap the `Quote` in a `<figure>` with a `<figcaption>` after it, not inside it.
