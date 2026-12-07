# Heading

A heading in Brandon Grotesque, in the theme's heading color. The tag (`level`) and the look (`size`) are set apart, so a heading can keep its place in the page outline while looking bigger or smaller.

## Parts

| Part      | Element                        | Children                         |
| --------- | ------------------------------ | -------------------------------- |
| `Heading` | `<h1>` to `<h6>`, from `level` | The heading text, in Title Case. |

## Props

| Prop    | Values                           | Default                                         | Does             |
| ------- | -------------------------------- | ----------------------------------------------- | ---------------- |
| `level` | `1` to `6`                       | `2`                                             | The heading tag. |
| `size`  | `"display"` `"h1"` `"h2"` `"h3"` | from `level`: 1 → `h1`, 2 → `h2`, 3 to 6 → `h3` | The type style.  |

Also takes the standard props of a heading element.

| Size      | Weight         | Size                                         | Line height |
| --------- | -------------- | -------------------------------------------- | ----------- |
| `display` | 900, lowercase | `clamp(4rem, 12vw, 9rem)`                    | 0.9         |
| `h1`      | 700            | `clamp(2.25rem, 3vw + 1.25rem, 3.5rem)`      | 1.05        |
| `h2`      | 700            | `clamp(1.625rem, 1.5vw + 1.125rem, 2.25rem)` | 1.15        |
| `h3`      | 700            | 1.375rem                                     | 1.2         |

## Theme behavior

- Takes `--heading` from the theme around it: purple on white and light, white on purple, blue and green.
- Sets no margins. `Prose` and `NotchCard.Contents` space it; anywhere else, the browser's default heading margins apply.
- `display` turns the text lowercase with CSS. Screen readers still read the source text.

## Examples

```tsx
<Heading>Upcoming Classes</Heading>
```

The page's h1, at the smaller h2 size:

```tsx
<Heading level={1} size="h2">
    Volunteer With Us
</Heading>
```

A display word for a bold moment:

```tsx
<Heading level={1} size="display">
    community
</Heading>
```

## Sanity mapping

| Where                        | Props                                                                       |
| ---------------------------- | --------------------------------------------------------------------------- |
| A block's `heading`          | `level={2}`; Advanced Heading Size Small → `size="h3"`, Large → `size="h1"` |
| The hero's `heading`         | `level={1}`; Heading Size Small → `size="h2"`                               |
| Rich text style `h1` or `h2` | `level={2}`                                                                 |
| Rich text style `h3` to `h6` | `level` 3 to 6                                                              |

## Accessibility

- Choose `level` for the page outline, never for the look. Use `size` for the look.
- Use one `level={1}` per page.
- Keep display headings short: a word or two.
