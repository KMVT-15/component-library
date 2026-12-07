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
- Sits on its container's left edge. To center it in a section, put it in a [Center](../layout/Center.md).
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

Centered in the section:

```tsx
<Center>
    <Prose>…</Prose>
</Center>
```

Without the 68ch cap, for full-width text:

```tsx
<Prose style={{ maxWidth: "none" }}>…</Prose>
```

## Accessibility

- Centered and right-aligned text is harder to read over many lines. Keep it to short passages.
- Keep the heading levels in order inside it; Prose doesn't check them.
