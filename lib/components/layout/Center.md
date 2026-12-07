# Center

A centered column, up to 50rem wide, for content that should sit in the middle of the section rather than on its left edge. Its main use is a run of text: a `Prose` inside it starts at the column's left edge, so the text is centered as a block but still reads left-aligned.

## Parts

| Part     | Element | Children                     |
| -------- | ------- | ---------------------------- |
| `Center` | `<div>` | Anything. Usually a `Prose`. |

## Props

No props of its own. Takes the standard props of a `<div>`.

## Theme behavior

- Follows the theme around it. It sets no colors.
- Sets no spacing. In a container narrower than 50rem it fills the width.

## Examples

```tsx
<Segment theme="light">
    <Segment.Content>
        <Center>
            <Prose>
                <Heading>Our Mission</Heading>
                <Paragraph>
                    Community media is how a city talks to itself.
                </Paragraph>
            </Prose>
        </Center>
    </Segment.Content>
</Segment>
```

## Accessibility

- Adds no semantics.
