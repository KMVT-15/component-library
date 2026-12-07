# ButtonRow

Lines up buttons side by side with a 12px gap, wrapping onto more lines when they don't fit.

## Parts

| Part        | Element | Children                     |
| ----------- | ------- | ---------------------------- |
| `ButtonRow` | `<div>` | `Button`s and `ButtonLink`s. |

## Props

No props of its own. Takes the standard props of a `<div>`.

## Theme behavior

- Sets no colors. Each button sets its own (see [Button](Button.md)).
- Follows the alignment of a `Prose` around it: left, centered or right. Outside `Prose` it lines up on the left.

## Examples

```tsx
<ButtonRow>
    <ButtonLink href="/classes">See Classes</ButtonLink>
    <ButtonLink href="/schedule" variant="secondary">
        Our Schedule
    </ButtonLink>
</ButtonRow>
```

Centered with the text around it:

```tsx
<Prose align="center">
    <Paragraph>Ready to make your own show?</Paragraph>
    <ButtonRow>
        <ButtonLink href="/join">Get Started</ButtonLink>
    </ButtonRow>
</Prose>
```

## Sanity mapping

Each run of consecutive `button` objects in rich text becomes one ButtonRow. The site's `groupButtons` helper does this grouping today.

## Accessibility

- Keep the buttons in the order people should consider them: the primary action first.
- Use one primary button per row; make the others `secondary`.
