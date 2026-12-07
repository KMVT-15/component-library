# Card

A card in a `CardGrid`: an optional image across the top, then a title and text. When its title has a link, the whole card is clickable. Cards have no border and 8px corners, so their fill alone sets them apart from the section.

## Parts

| Part         | Element                                                 | Children                                                                                               |
| ------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `Card`       | `<li>`                                                  | `Card.Image` (optional), then `Card.Body`. Goes directly inside a `CardGrid`.                          |
| `Card.Image` | `<div>`                                                 | One image: `<img>`, `next/image` or `SanityImage`. Any `<img>` inside is stretched to cover the frame. |
| `Card.Body`  | `<div>`                                                 | `Card.Title`, then content such as `Paragraph`s, a `List` or a `ButtonRow`. Spaced with an 8px gap.    |
| `Card.Title` | a `Heading`, with an `<a>` inside when it has an `href` | The title text.                                                                                        |

## Props

| Part         | Prop    | Values                           | Default  | Does                                                                    |
| ------------ | ------- | -------------------------------- | -------- | ----------------------------------------------------------------------- |
| `Card`       | `color` | `"gray"` `"white"`               | `"gray"` | The card's fill.                                                        |
| `Card.Image` | `ratio` | `"16:9"` `"4:3"` `"1:1"` `"4:5"` | `"16:9"` | The image frame's shape.                                                |
| `Card.Title` | `href`  | string                           | none     | Links the title, and with it the whole card.                            |
| `Card.Title` | `level` | `1` to `6`                       | `3`      | The heading tag. Also takes `size`, like [Heading](content/Heading.md). |

`Card`, `Card.Image` and `Card.Body` also take the standard props of their element.

## Theme behavior

- The card's fill comes only from its own `color`, set by whoever uses it, never from the section. Choose it for the section:
    - On white sections: `color="gray"`.
    - On light, purple, blue and green sections: `color="white"`.
- `Card.Body` sets `data-theme="white"`, so the text inside is always ink with purple headings and blue links, on either fill.
- The focus ring follows the section: blue on white and light, white on purple, blue and green. It goes around the whole card when its title link has keyboard focus.
- Hovering a linked card underlines its title.
- Links in the text sit above the whole-card link, so they still go to their own pages.
- An empty `Card.Image` shows a light gray placeholder.

## Examples

```tsx
<CardGrid>
    <Card>
        <Card.Image>
            <img src={studioPhoto} alt="" />
        </Card.Image>
        <Card.Body>
            <Card.Title href="/classes/studio">Studio Production</Card.Title>
            <Paragraph>
                Read the <Link href="/courses">course list</Link>.
            </Paragraph>
        </Card.Body>
    </Card>
</CardGrid>
```

A text-only card on a colored section:

```tsx
<Segment theme="purple">
    <Segment.Content>
        <CardGrid columns={2}>
            <Card color="white">
                <Card.Body>
                    <Card.Title>Weekday Hours</Card.Title>
                    <Paragraph>Monday to Friday, 10am to 6pm.</Paragraph>
                </Card.Body>
            </Card>
        </CardGrid>
    </Segment.Content>
</Segment>
```

A portrait photo with a button inside, and no whole-card link:

```tsx
<Card>
    <Card.Image ratio="4:5">
        <img src={volunteerPhoto} alt="Maria at the switcher" />
    </Card.Image>
    <Card.Body>
        <Card.Title>Maria Lopez</Card.Title>
        <Paragraph size="small">Volunteer since 2019</Paragraph>
        <ButtonRow>
            <ButtonLink href="/volunteer">Join Her</ButtonLink>
        </ButtonRow>
    </Card.Body>
</Card>
```

## Sanity mapping

The `card` object, used by the `cardGrid` and `sideCards` blocks.

| Sanity field                    | Becomes                                                                           |
| ------------------------------- | --------------------------------------------------------------------------------- |
| (from the block's `background`) | `color`: `"gray"` on white, `"white"` on light, purple, blue and green            |
| `image`                         | a `SanityImage` inside `Card.Image`; leave `Card.Image` out when there's no image |
| block Advanced Card Image Ratio | `ratio`: Default → `"16:9"`, else the same value                                  |
| `title`                         | `Card.Title`                                                                      |
| `link`                          | `Card.Title` `href`, resolved like [Link](content/Link.md)                        |
| `text`                          | rich text in `Card.Body`                                                          |

## Accessibility

- The title link is the card's only link target, so screen readers hear one link per card, named by the title.
- Give card images `alt=""` when they only illustrate the title, which is the usual case. Describe them when they show something the text doesn't.
- Don't put a second link that goes to the same place as the title in the body.
- Keep the title `level` in order with the heading above the grid: h3 under an h2.
