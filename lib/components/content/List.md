# List

A bulleted or numbered list. Markers are in the theme's heading color, and lists can nest.

## Parts

| Part        | Element                          | Children                                                             |
| ----------- | -------------------------------- | -------------------------------------------------------------------- |
| `List`      | `<ul>`, or `<ol>` when `ordered` | `List.Item`s only.                                                   |
| `List.Item` | `<li>`                           | Text and inline elements, and optionally a nested `List` at the end. |

## Props

| Part   | Prop      | Values    | Default | Does                                                              |
| ------ | --------- | --------- | ------- | ----------------------------------------------------------------- |
| `List` | `ordered` | `boolean` | `false` | Numbers the items instead of bulleting them, with aligned digits. |

`List` also takes the standard props of an `<ol>`, so `start` and `reversed` work on numbered lists. It can't take a `ref`. `List.Item` takes the standard props of an `<li>`.

## Theme behavior

- Markers take `--heading`: purple on white and light, white on purple, blue and green.
- Items are 8px apart. A nested list starts 8px below its item.
- Bullets are discs; nested bulleted lists use circles.
- Sets its own `list-style`, so it keeps its markers even under a CSS reset like Tailwind's that removes them.

## Examples

```tsx
<List>
    <List.Item>Camera basics</List.Item>
    <List.Item>
        Lighting
        <List>
            <List.Item>Three-point lighting</List.Item>
            <List.Item>Green screen</List.Item>
        </List>
    </List.Item>
</List>
```

Numbered steps that continue from an earlier list:

```tsx
<List ordered start={4}>
    <List.Item>Book the studio</List.Item>
    <List.Item>Pick up your key card</List.Item>
</List>
```

## Sanity mapping

Rich text blocks with a `listItem`. Consecutive items with the same `listItem` and `level` form one `List`.

| Portable Text         | Props                                                      |
| --------------------- | ---------------------------------------------------------- |
| `listItem: "bullet"`  | `List`                                                     |
| `listItem: "number"`  | `List ordered`                                             |
| `level: 2` and deeper | a `List` nested in the last `List.Item` of the level above |

## Accessibility

- Use a list whenever items are a list, so screen readers announce how many there are.
- Only put `List.Item`s directly inside a `List`.
