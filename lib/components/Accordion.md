# Accordion

A list of items that open to show more, such as questions and their answers. It uses `<details>`, so it works without JavaScript, and each item opens on its own.

## Parts

| Part                | Element                                    | Children                                             |
| ------------------- | ------------------------------------------ | ---------------------------------------------------- |
| `Accordion`         | `<div>`                                    | `Accordion.Item`s only.                              |
| `Accordion.Item`    | `<details>`                                | An `Accordion.Title`, then an `Accordion.Content`.   |
| `Accordion.Title`   | `<summary>`, with a `Heading` and a + icon | The title text, such as the question.                |
| `Accordion.Content` | `<div>`                                    | What shows when the item is open. Usually a `Prose`. |

## Props

| Part              | Prop    | Values     | Default | Does                                         |
| ----------------- | ------- | ---------- | ------- | -------------------------------------------- |
| `Accordion.Item`  | `open`  | boolean    | `false` | Starts the item open.                        |
| `Accordion.Title` | `level` | `1` to `6` | `3`     | The heading tag. It always uses the h3 size. |

Each part also takes the standard props of its element.

## Theme behavior

- Follows the section's theme. Titles and the + icon use its heading color, the lines between items its rule color, and the focus ring its focus color.
- Fills its container. To center it in a section, put it in a [Center](layout/Center.md); to put a heading beside it, use a [Split](layout/Split.md).
- The + turns into an × when an item opens, over 150ms, or at once with reduced motion.
- The content leaves 48px clear on the right, under the icon.

## Examples

```tsx
<Accordion>
    <Accordion.Item>
        <Accordion.Title>How do I become a member?</Accordion.Title>
        <Accordion.Content>
            <Prose>
                <Paragraph>
                    Sign up at the front desk or{" "}
                    <Link href="/join">online</Link>.
                </Paragraph>
            </Prose>
        </Accordion.Content>
    </Accordion.Item>
</Accordion>
```

With a heading beside it, from 768px:

```tsx
<Split ratio="1:2">
    <Prose>
        <Heading>Frequently Asked Questions</Heading>
    </Prose>
    <Accordion>…</Accordion>
</Split>
```

Without a heading, centered:

```tsx
<Center>
    <Accordion>…</Accordion>
</Center>
```

## Sanity mapping

The `faq` block.

| Sanity field           | Becomes                                                   |
| ---------------------- | --------------------------------------------------------- |
| `heading`, `intro`     | a `Prose` in a `Split ratio="1:2"` beside the `Accordion` |
| (no heading or intro)  | the `Accordion` in a `Center`                             |
| `items`                | one `Accordion.Item` per item                             |
| `items[].question`     | `Accordion.Title`                                         |
| `items[].answer`       | a `Prose` in `Accordion.Content`                          |
| Advanced Content Width | Full: leave out the `Center`                              |

The site puts the heading beside the questions from 1024px, and caps the list at 48rem; Split goes side by side from 768px and Center caps it at 50rem.

## Accessibility

- `<details>` and `<summary>` give keyboard and screen reader support for free: Tab to a title, then Enter or Space to open it. Screen readers announce whether it's open.
- Each title is a heading, so people can jump between questions by heading. Keep `level` one below the heading above: h3 under an h2.
- The + icon is hidden from screen readers.
- Browser find-in-page doesn't search closed items in every browser. Don't hide anything people must find.
