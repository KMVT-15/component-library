# Prose

The container for rich text. It caps lines at a readable 68ch, sets the body type, and spaces its children evenly. Wrap any run of content components in it: paragraphs, headings, lists, quotes, figures and button rows.

## Parts

| Part    | Element | Children                                |
| ------- | ------- | --------------------------------------- |
| `Prose` | `<div>` | Content components, as direct children. |

## Props

| Prop    | Values                        | Default  | Does                                                                                                     |
| ------- | ----------------------------- | -------- | -------------------------------------------------------------------------------------------------------- |
| `align` | `"left"` `"center"` `"right"` | `"left"` | Aligns the text, and moves the 68ch column and each child to match. A `ButtonRow` inside follows it too. |

Also takes the standard props of a `<div>`.

## Theme behavior

- Follows the theme around it. It sets no colors.
- Sits on its container's left edge. To center it like the rich text block, put it in a [Center](../layout/Center.md).
- Sets the body type: 1.125rem with a line height of 1.6.
- Removes its children's own top and bottom margins, then puts 20px between each pair. An `<h2>` gets more room above it (24px, 40px from 768px), unless it comes first.
- Spacing only works on direct children. Wrapping children in a `<div>` makes them one item; a fragment (`<>…</>`) is fine.
- Sets the `--content-align` CSS variable, which `ButtonRow` reads.

## Examples

```tsx
<Prose>
    <Heading>About KMVT 15</Heading>
    <Paragraph>We have served Mountain View since 1983.</Paragraph>
    <List>
        <List.Item>Studio classes</List.Item>
        <List.Item>Public access channels</List.Item>
    </List>
</Prose>
```

Centered, for a short hero:

```tsx
<Prose align="center">
    <Heading level={1} size="display">
        community
    </Heading>
    <Paragraph>Make media with your neighbors.</Paragraph>
    <ButtonRow>
        <Button theme="white">Watch Live</Button>
    </ButtonRow>
</Prose>
```

Centered in the section, like the rich text block:

```tsx
<Center>
    <Prose>…</Prose>
</Center>
```

Without the 68ch cap, for full-width text:

```tsx
<Prose style={{ maxWidth: "none" }}>…</Prose>
```

## Sanity mapping

Every `blockContent` field (`content`, `intro`, `leftContent`, `rightContent`, card `text`, FAQ `answer`) renders as one Prose, with each Portable Text block mapped to a content component:

| Portable Text                     | Component                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| style `normal`                    | `Paragraph`                                                                                |
| style `h1`, `h2`                  | `Heading level={2}` (the block's own heading is the h2, so content never adds a second h1) |
| style `h3` to `h6`                | `Heading` with the same `level`                                                            |
| style `blockquote`                | `Quote`                                                                                    |
| `listItem: "bullet"` / `"number"` | `List` / `List ordered`, nesting by `level`                                                |
| mark `strong`, `em`               | `<strong>`, `<em>`                                                                         |
| annotation `link`                 | `Link`                                                                                     |
| a run of `button` objects         | one `ButtonRow` of `ButtonLink`s                                                           |

A block's `heading` goes in the same Prose as its `intro`, as a `Heading level={2}`.

| Sanity field                 | Prop                                                         |
| ---------------------------- | ------------------------------------------------------------ |
| Advanced Text Align          | `align`                                                      |
| Advanced Content Width: Full | no `Center` around it, and `style` that removes the 68ch cap |

## Accessibility

- Centered and right-aligned text is harder to read over many lines. Keep it to short passages.
- Keep the heading levels in order inside it; Prose doesn't check them.
