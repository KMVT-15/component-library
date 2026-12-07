# Split

Puts two things side by side: text beside an image, text beside cards, or a heading beside a list. On phones they stack, first child on top; from 768px they sit in a row with a 64px gap.

## Parts

| Part    | Element | Children                                                |
| ------- | ------- | ------------------------------------------------------- |
| `Split` | `<div>` | Exactly two children, such as a `Prose` and a `Figure`. |

## Props

| Prop      | Values                  | Default   | Does                                                                                     |
| --------- | ----------------------- | --------- | ---------------------------------------------------------------------------------------- |
| `ratio`   | `"1:1"` `"3:2"` `"1:2"` | `"1:1"`   | The widths of the first and second child, in source order.                               |
| `align`   | `"start"` `"center"`    | `"start"` | Lines the two children up at the top, or centers them on each other.                     |
| `reverse` | boolean                 | `false`   | Shows the second child on the left from 768px. Phones and the source order don't change. |

Also takes the standard props of a `<div>`.

## Theme behavior

- Follows the theme around it. It sets no colors.
- Removes its children's own top and bottom margins.
- The gap is 40px when stacked on phones, 64px side by side.
- An image inside needs to fill its column itself. A `Figure` does this.

## Examples

Text beside an image, centered on each other:

```tsx
<Split align="center">
    <Prose>
        <Heading>Text and Image</Heading>
        <Paragraph>Classes run every week.</Paragraph>
    </Prose>
    <Figure>
        <img src={studioPhoto} alt="Students at the switcher" />
    </Figure>
</Split>
```

Image on the left, with the text still read first:

```tsx
<Split align="center" reverse>
    <Prose>…</Prose>
    <Figure>…</Figure>
</Split>
```

Text beside a column of cards:

```tsx
<Split ratio="3:2">
    <Prose>…</Prose>
    <CardGrid columns={1}>…</CardGrid>
</Split>
```

## Sanity mapping

| Sanity block         | Becomes                                                                                         |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| `textImage`          | `Split align="center"`, text then image; `reverse` when Image Position is Left                  |
| `sideCards`          | `Split ratio="3:2"`, text then `CardGrid columns={1}`; `reverse` when the cards are on the left |
| `twoColumn`          | `Split`, with a `Prose` for each column                                                         |
| `faq` with a heading | `Split ratio="1:2"`, a `Prose` with the heading and intro, then the questions                   |

The site's FAQ goes side by side from 1024px, and its two-column block uses a smaller gap. Split uses one breakpoint and gap for all of them.

## Accessibility

- `reverse` changes only the picture. Screen readers and the keyboard still meet the first child first, so put the text first.
