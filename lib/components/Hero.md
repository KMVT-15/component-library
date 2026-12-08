# Hero

A page's opening: full-bleed photos, one at a time, behind the page's heading and intro, which stay put as the photos change. The photos move on every 6 seconds. Swipes, the arrows or the dots change photo. Without photos it's a plain dark block.

## Parts

| Part           | Element     | Children                                                                                                       |
| -------------- | ----------- | -------------------------------------------------------------------------------------------------------------- |
| `Hero`         | `<section>` | An optional `Hero.Slides`, then `Hero.Content`. Goes straight on the page, not in a `Segment`.                 |
| `Hero.Slides`  | `<div>`     | One image per photo: an `<img>`, or a component that renders one. Each is stretched to cover the hero.         |
| `Hero.Content` | `<div>`     | The text: usually a level 1 `Heading`, `Paragraph`s and a `ButtonRow`. Spaced 24px apart, centered vertically. |

## Props

| Part          | Prop        | Values | Default  | Does                                                            |
| ------------- | ----------- | ------ | -------- | --------------------------------------------------------------- |
| `Hero.Slides` | `label`     | string | required | Names the carousel for screen readers, e.g. the page's heading. |
| `Hero.Slides` | `className` | string |          | Added to its root.                                              |

`Hero` and `Hero.Content` take the standard props of their element.

## Theme behavior

- Has no `theme` prop. Its look doesn't fit the five themes: its text is always white on photos, so it sets `data-theme="purple"` itself for white text, headings and focus rings, and fills in behind the photos with ink (`--color-ink`) instead of purple, so nothing flashes while they load. Put buttons in it with `theme="white"`.
- The photos aren't tinted. Choose photos dark or busy-free enough behind the text for white text to read.
- The arrows and dots use the theme's text color, the arrows at 60% until hovered and the other dots at 50%.
- The text lines up with the 72rem column of other sections, and keeps 80px from the sides from 768px to clear the arrows. Headings are at most 24 characters wide.
- The text is centered vertically, with at least 60px above and below it on phones and 56px from 768px, which keeps it clear of the dots. From 768px the hero is at least 432px tall; longer text grows it.

## Examples

```tsx
<Hero>
    <Hero.Slides label="KMVT 15 is Silicon Valley's local community media center">
        <img src={studioPhoto} alt="" />
        <img src={crewPhoto} alt="" />
    </Hero.Slides>
    <Hero.Content>
        <Heading level={1}>
            KMVT 15 is Silicon Valley's local community media center.
        </Heading>
        <Paragraph>
            We connect our community with the education, network, and technology
            to tell local stories.
        </Paragraph>
        <ButtonRow>
            <ButtonLink theme="white" href="/watch">
                watch
            </ButtonLink>
            <ButtonLink theme="white" variant="secondary" href="/donate">
                donate
            </ButtonLink>
        </ButtonRow>
    </Hero.Content>
</Hero>
```

## Accessibility

- `Hero.Slides` follows the WAI-ARIA carousel pattern: a labeled region, with each photo a group labeled "1 of 5". Photos not shown are hidden from screen readers.
- It has no pause button. Instead, focusing a control holds the photo, and changing photo by hand, or touching it, stops it moving on. With reduced motion it starts stopped and doesn't animate.
- The arrows show from 768px; phones swipe. The dots show at every size and are 24px targets.
- On touch screens, swipes on the text pass through to the photos; its links and buttons still take taps. With a mouse the text takes the pointer as usual.
- While playing, photo changes aren't announced. Once stopped, they are.
- Give photos `alt=""` when they're decoration behind the heading, otherwise alt text.
