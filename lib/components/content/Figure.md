# Figure

An image within a run of content, with an optional caption below it. The image fills the width of its container and has 8px rounded corners.

## Parts

| Part             | Element        | Children                                                                                    |
| ---------------- | -------------- | ------------------------------------------------------------------------------------------- |
| `Figure`         | `<figure>`     | One image (an `<img>`, or a component that renders one), then an optional `Figure.Caption`. |
| `Figure.Caption` | `<figcaption>` | The caption text. Small (0.875rem) and muted.                                               |

## Props

No props of their own. Each part takes the standard props of its element.

## Theme behavior

- The caption takes `--muted`: muted gray on white, ink on light, white on purple, blue and green.
- Any `<img>` inside is made full width, keeps its aspect ratio, and gets the rounded corners.
- Removes the browser's default side indent.

## Examples

```tsx
<Figure>
    <img src={studioPhoto} alt="Students framing a shot in Studio A" />
    <Figure.Caption>Studio A during a spring class.</Figure.Caption>
</Figure>
```

## Accessibility

- Every meaningful image needs alt text. The caption doesn't replace it: alt describes the image, the caption adds context.
- Use `alt=""` only for purely decorative images.
