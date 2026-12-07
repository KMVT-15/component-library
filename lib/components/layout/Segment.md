# Segment

A full-width band of page that sets the background for everything inside it. Every page block sits in one. Use `Segment.Content` inside it for the standard 72rem column, or leave that out for full-bleed layouts.

## Parts

| Part              | Element     | Children                                                                                                                 |
| ----------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| `Segment`         | `<section>` | Anything. Usually one `Segment.Content`.                                                                                 |
| `Segment.Content` | `<div>`     | The block's content. Centered, 72rem wide at most, with side gutters (16px, 24px from 640px) and top and bottom padding. |

## Props

| Prop    | Values                                            | Default   | Does                                                                                                 |
| ------- | ------------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------- |
| `theme` | `"white"` `"light"` `"purple"` `"blue"` `"green"` | `"white"` | Sets the background and the text, heading, link, muted, rule and focus colors for everything inside. |

Both parts also take the standard props of their element, such as `id` and `className`.

## Theme behavior

- Sets `data-theme` on the `<section>`. Headings, links, lists, quotes and other content inside follow it automatically.
- Buttons don't follow it. Give each button its own `theme` (see [Button](../Button.md)).
- Sets the body type (Futura PT, 1.125rem, line height 1.6) for everything inside.
- `Segment.Content` pads less on white (64px, 80px from 768px) than on the other backgrounds (80px, 112px), so plain white sections sit closer together.

## Examples

```tsx
<Segment theme="light">
    <Segment.Content>
        <Prose>
            <Heading>Our Mission</Heading>
            <Paragraph>
                Community media is how a city talks to itself.
            </Paragraph>
        </Prose>
    </Segment.Content>
</Segment>
```

A full-bleed band, with no content column:

```tsx
<Segment theme="purple">
    <img src={banner} alt="The studio floor during a live show" />
</Segment>
```

An anchor target, with the spacing tightened:

```tsx
<Segment theme="green" id="volunteer">
    <Segment.Content style={{ paddingBlock: "2rem" }}>…</Segment.Content>
</Segment>
```

## Sanity mapping

Every page builder block renders as a Segment.

| Sanity field                                     | Prop                                                           |
| ------------------------------------------------ | -------------------------------------------------------------- |
| `background`: `none`                             | `theme="white"`                                                |
| `background`: `light`, `purple`, `blue`, `green` | the same `theme`                                               |
| `background`: `follow`                           | the theme of the reusable component it sits in, else `"white"` |
| `background`: legacy `dark` / `mountains`        | `"purple"` / `"blue"`                                          |
| `anchorId`                                       | `id`                                                           |
| `hidden`                                         | don't render the block                                         |

The Advanced tab's Top Spacing, Bottom Spacing, Content Width and Show On have no props yet. Set them with `className` or `style` for now.

## Accessibility

- A `<section>` is only announced as a landmark when it has a name. Give it `aria-labelledby` pointing at its heading if it should be one.
- Check the text you put on green: white on green is only 3.4:1, so keep it to large text.
