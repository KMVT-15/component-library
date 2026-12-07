# Stack

Stacks a section's parts with room between them: usually a heading in a `Prose` above a `CardGrid` or other content. The gap is 40px, 48px from 768px.

## Parts

| Part    | Element | Children                                |
| ------- | ------- | --------------------------------------- |
| `Stack` | `<div>` | The parts to stack, as direct children. |

## Props

No props of its own. Takes the standard props of a `<div>`.

## Theme behavior

- Follows the theme around it. It sets no colors.
- Removes its children's own top and bottom margins, so only the gap spaces them.
- Children stretch to the full width, unless they cap their own width.

## Examples

```tsx
<Segment theme="white">
    <Segment.Content>
        <Stack>
            <Prose>
                <Heading>Card Grid</Heading>
            </Prose>
            <CardGrid>…</CardGrid>
        </Stack>
    </Segment.Content>
</Segment>
```

## Sanity mapping

Blocks with a heading or intro above their content (`cardGrid`, `stats`, `sponsors`) wrap a `Prose` with the heading and intro, then the content, in a Stack. Without a heading or intro, leave the Stack out.

## Accessibility

- Adds no semantics. Reading order is the source order.
