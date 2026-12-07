# Link

An inline text link: underlined (1px, 3px below the text) in the theme's link color. For a link that looks like a button, use `ButtonLink` (see [Button](../Button.md)).

## Parts

| Part   | Element | Children       |
| ------ | ------- | -------------- |
| `Link` | `<a>`   | The link text. |

## Props

No props of its own. Takes the standard props of an `<a>`: `href`, `target`, `rel` and so on.

## Theme behavior

- Takes `--link`: blue on white, purple on light (blue is only 3.2:1 there), white on purple, blue and green.
- Shows a 2px focus ring in `--focus` (blue on white and light, white on colored sections) when reached by keyboard only.
- Any plain `<a>` inside a themed area also gets the link color, but not the underline or focus ring. Use `Link` for both.

## Examples

```tsx
<Paragraph>
    Read our <Link href="/policies">programming policies</Link>.
</Paragraph>
```

A link to another site:

```tsx
<Link href="https://www.mountainview.gov" rel="external">
    City of Mountain View
</Link>
```

## Sanity mapping

The rich text `link` annotation, which uses the shared `link` type.

| Sanity field                                | Prop                                         |
| ------------------------------------------- | -------------------------------------------- |
| `page` (a reference)                        | `href`: the page's slug, with a leading `/`  |
| `url`                                       | `href` as given (http, https, mailto or tel) |
| `href` (links saved before the `link` type) | `href` as given                              |

The site's `linkHref` helper resolves this today; keep using it when mapping.

## Accessibility

- Write link text that makes sense on its own. Avoid "click here" and "read more".
- Don't open links in a new tab unless there's a reason. If you do, say so in the text.
