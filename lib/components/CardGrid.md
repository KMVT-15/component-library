# CardGrid

Lays out `Card`s in a grid of equal columns with a 24px gap. On phones the cards stack; from 640px up there are two columns, and from 1024px up three or four.

## Parts

| Part       | Element | Children      |
| ---------- | ------- | ------------- |
| `CardGrid` | `<ul>`  | `Card`s only. |

## Props

| Prop      | Values          | Default                  | Does                            |
| --------- | --------------- | ------------------------ | ------------------------------- |
| `columns` | `1` `2` `3` `4` | from the number of cards | The most columns the grid uses. |

Also takes the standard props of a `<ul>`.

Without `columns`, the grid picks a count so rows come out even where it can: 2 cards get 2 columns, a multiple of 4 gets 4, and anything else gets 3.

| `columns` | Phones | From 640px | From 1024px |
| --------- | ------ | ---------- | ----------- |
| `1`       | 1      | 1          | 1           |
| `2`       | 1      | 2          | 2           |
| `3`       | 1      | 2          | 3           |
| `4`       | 1      | 2          | 4           |

## Theme behavior

- Sets no colors. Each `Card` sets its own fill.
- Sets no margin. Space it from the heading above with a [Stack](layout/Stack.md).

## Examples

```tsx
<Segment theme="white">
    <Segment.Content>
        <Stack>
            <Prose>
                <Heading>Our Community</Heading>
            </Prose>
            <CardGrid>
                <Card>…</Card>
                <Card>…</Card>
                <Card>…</Card>
                <Card>…</Card>
            </CardGrid>
        </Stack>
    </Segment.Content>
</Segment>
```

A single stacked column, for cards beside text:

```tsx
<CardGrid columns={1}>
    <Card>…</Card>
    <Card>…</Card>
</CardGrid>
```

## Sanity mapping

| Sanity block | Becomes                                                                  |
| ------------ | ------------------------------------------------------------------------ |
| `cardGrid`   | `CardGrid` with no `columns`, in a `Stack` under the heading's `Prose`   |
| `sideCards`  | `CardGrid columns={1}`, in a `Split ratio="3:2"` beside the block's text |

## Accessibility

- It's a list, so screen readers announce how many cards there are.
- `role="list"` is set because Safari drops list semantics from lists without bullets.
