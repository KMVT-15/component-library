# NotchCard

A callout panel with a photo on the left and text on the right. The photo's right edge is cut by the K mark's notch (brand guide page 15). Use it for promos and calls to action, at most one per section. From 768px up the photo and text sit side by side; below that the photo stacks above the text and the notch is hidden.

## Parts

| Part                 | Element | Children                                                                                                                                                                                        |
| -------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NotchCard`          | `<div>` | `NotchCard.Image` first, then `NotchCard.Contents`. The notch is always on the image's right edge, so the image must come first.                                                                |
| `NotchCard.Image`    | `<div>` | One image: `<img>`, `next/image` or `SanityImage`. Any `<img>` inside is stretched to cover the frame. Can also hold anything else that fills the frame. Shows a placeholder color while empty. |
| `NotchCard.Contents` | `<div>` | The text: headings, paragraphs, a `ButtonRow`. Spaced with a 24px gap; the children's own margins are removed.                                                                                  |

## Props

| Part              | Prop    | Values                                            | Default    | Does                                                                                                                   |
| ----------------- | ------- | ------------------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------- |
| `NotchCard`       | `theme` | `"white"` `"light"` `"purple"` `"blue"` `"green"` | `"purple"` | The panel color and the colors of everything inside it.                                                                |
| `NotchCard.Image` | `tint`  | `"purple"` `"blue"`                               | none       | Turns the photo grayscale and multiplies a brand color over it.                                                        |
| `NotchCard.Image` | `flip`  | `boolean`                                         | `false`    | Mirrors the notch so it points right, like a forward arrow. The guide prefers the unflipped notch, which reads as a K. |

All parts also take the standard props of a `<div>`.

## Theme behavior

- The card sets its own `data-theme`, so it doesn't follow the section. Pick a theme that differs from the section: `purple` on white or light sections, `white` on purple, blue or green ones.
- The notch is filled with the card's own color.
- The card is 56rem wide at most and centered. Override `max-width` with `className` for a full-width card.

## Examples

```tsx
<Segment theme="white">
    <Segment.Content>
        <NotchCard>
            <NotchCard.Image tint="blue">
                <img src={crewPhoto} alt="Volunteers running a studio camera" />
            </NotchCard.Image>
            <NotchCard.Contents>
                <Heading>Join the Crew</Heading>
                <Paragraph>Help run live shows every week.</Paragraph>
                <ButtonRow>
                    <Button theme="white">Get Involved</Button>
                </ButtonRow>
            </NotchCard.Contents>
        </NotchCard>
    </Segment.Content>
</Segment>
```

On a colored section, with a white panel:

```tsx
<Segment theme="blue">
    <Segment.Content>
        <NotchCard theme="white">
            <NotchCard.Image tint="purple" flip>
                …
            </NotchCard.Image>
            <NotchCard.Contents>…</NotchCard.Contents>
        </NotchCard>
    </Segment.Content>
</Segment>
```

With no photo: a gradient and a display word fill the frame instead.

```tsx
<NotchCard theme="white">
    <NotchCard.Image>
        <div aria-hidden="true" className={styles.liveGradient}>
            live
        </div>
    </NotchCard.Image>
    <NotchCard.Contents>
        <Heading>On Air Now</Heading>
        {/* … */}
    </NotchCard.Contents>
</NotchCard>
```

## Sanity mapping

The `notchCard` block.

| Sanity field                 | Becomes                                                                                 |
| ---------------------------- | --------------------------------------------------------------------------------------- |
| `background`                 | the surrounding `Segment`'s `theme`                                                     |
| (from `background`)          | `NotchCard` `theme`: `"purple"` on white and light, `"white"` on purple, blue and green |
| `image`                      | a `SanityImage` inside `NotchCard.Image`                                                |
| `tint`                       | `tint`: `"blue"`, or `"purple"` when the section is blue                                |
| `flip`                       | `flip`                                                                                  |
| `heading`                    | `<Heading level={2}>` in `NotchCard.Contents`, sized by Advanced Heading Size           |
| `content`                    | rich text in `NotchCard.Contents`                                                       |
| Advanced Content Width: Full | `className` that removes the 56rem cap                                                  |

## Accessibility

- Give the image alt text that describes the photo, or `alt=""` if it's decorative. The notch and tint are hidden from screen readers.
- Pick the heading `level` that fits the page outline; the card doesn't choose one.
- White text on a green card is only 3.4:1. Keep text short and large there.
