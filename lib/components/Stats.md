# Stats

A row of big figures, each with a short label under it, such as "770,000+ residents reached". A short colored bar sits above each figure.

## Parts

| Part          | Element | Children                                              |
| ------------- | ------- | ----------------------------------------------------- |
| `Stats`       | `<dl>`  | `Stats.Item`s only.                                   |
| `Stats.Item`  | `<div>` | A `Stats.Label`, then a `Stats.Value`, in that order. |
| `Stats.Label` | `<dt>`  | What the figure counts, as plain text.                |
| `Stats.Value` | `<dd>`  | The figure, as text: `1984`, `770,000+`, `29%`.       |

## Props

No props of their own. Each part takes the standard props of its element.

## Theme behavior

- The figures use the section's heading color: purple on white and light, white on purple, blue and green. Labels use the body text color.
- The bars step through purple, blue and green, left to right. On purple, blue and green sections they're all white. They follow the nearest theme, so a Stats in a white card on a green section gets the brand colors again.
- The bar color comes from the `--stats-bar-color` theme variable: unset on white and light, so the bars use the brand colors, and white on the others.
- The value shows above its label, though it comes second in the source.
- Two columns on phones. From 768px, as many columns of at least 176px as fit: five stats share a row on wide screens, and wrap to four and one at about 1024px.
- Figures shrink with their column, from 64px down to 32px, so long values still fit.
- Sets no margin. Space it from the heading above with a [Stack](layout/Stack.md).

## Examples

```tsx
<Stack>
    <Prose>
        <Heading>By the Numbers</Heading>
    </Prose>
    <Stats>
        <Stats.Item>
            <Stats.Label>Year we started broadcasting</Stats.Label>
            <Stats.Value>1984</Stats.Value>
        </Stats.Item>
        <Stats.Item>
            <Stats.Label>Residents reached</Stats.Label>
            <Stats.Value>770,000+</Stats.Value>
        </Stats.Item>
    </Stats>
</Stack>
```

## Sanity mapping

The `stats` block. Its `heading` and `intro` go in a `Prose` above, in a `Stack`.

| Sanity field    | Becomes                   |
| --------------- | ------------------------- |
| `stats`         | one `Stats.Item` per stat |
| `stats[].label` | `Stats.Label`             |
| `stats[].value` | `Stats.Value`             |

## Accessibility

- It's a description list, so screen readers read each label with its figure.
- The label comes first in the source, so screen readers say "Residents reached, 770,000+". Keep labels short enough to make sense on their own.
- The bars are decorative and invisible to screen readers.
