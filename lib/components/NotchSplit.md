# NotchSplit

Text beside a full-bleed photo, split by the K mark's notch: the section's color comes to a rounded point where it meets the photo. From 768px the text and photo each take half the width, at least 576px tall. On phones the photo sits below the text, without the notch.

## Parts

| Part                  | Element | Children                                                                                                 |
| --------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| `NotchSplit`          | `<div>` | `NotchSplit.Contents`, then `NotchSplit.Image`. Goes straight in a `Segment`, without `Segment.Content`. |
| `NotchSplit.Contents` | `<div>` | The text: usually a `Heading`, a `Prose` and a `ButtonRow`. Spaced 24px apart, centered vertically.      |
| `NotchSplit.Image`    | `<div>` | One image: an `<img>`, or a component that renders one. Any `<img>` inside is stretched to cover it.     |

## Props

| Part               | Prop       | Values             | Default   | Does                                                                                            |
| ------------------ | ---------- | ------------------ | --------- | ----------------------------------------------------------------------------------------------- |
| `NotchSplit.Image` | `position` | `"left"` `"right"` | `"right"` | Which side the photo is on from 768px. Phones and the source order don't change.                |
| `NotchSplit.Image` | `flip`     | boolean            | `false`   | Mirrors the notch. Its point aims left by default, and right like a forward arrow when flipped. |

Each part also takes the standard props of its element.

## Theme behavior

- Follows the theme of the `Segment` it's in. The notch is filled with the section's `--surface`, so it always matches the background.
- The text lines up with the 72rem column of other sections on its outer side, and keeps 48px from the photo on the inner side.
- Pads the text 80px top and bottom on phones, 112px from 768px, whatever the section's theme.
- An empty `NotchSplit.Image` shows a placeholder in a faint tint of the text color.

## Examples

```tsx
<Segment theme="purple">
    <NotchSplit>
        <NotchSplit.Contents>
            <Heading>And, You!</Heading>
            <Prose>
                <Paragraph>
                    Produce your own show, or learn your way around a studio.
                </Paragraph>
            </Prose>
            <ButtonRow>
                <ButtonLink theme="white" href="/contact">
                    Get in Touch
                </ButtonLink>
            </ButtonRow>
        </NotchSplit.Contents>
        <NotchSplit.Image position="left">
            <img src={crewPhoto} alt="Volunteers running cameras on set" />
        </NotchSplit.Image>
    </NotchSplit>
</Segment>
```

## Accessibility

- The text comes first in the source whichever side the photo is on, so screen readers reach it first.
- The notch is decorative and hidden from screen readers.
- Give the photo alt text when it shows something the text doesn't, otherwise `alt=""`.
