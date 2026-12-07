# Center

A centered column, up to 50rem wide, for content that should sit in the middle of the section rather than on its left edge. Its main use is the rich text block: a `Prose` inside it starts at the column's left edge, the way the site's rich text does.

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

## Sanity mapping

| Sanity block | Becomes                                                                                                   |
| ------------ | --------------------------------------------------------------------------------------------------------- |
| `richText`   | a `Prose` in a `Center`. With Advanced Content Width: Full, leave out the `Center` and lift the 68ch cap. |

## Accessibility

- Adds no semantics.
