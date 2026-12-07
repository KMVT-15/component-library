# Divider

A 1px horizontal rule in the theme's rule color, for a change of topic within a run of content.

## Parts

| Part      | Element | Children |
| --------- | ------- | -------- |
| `Divider` | `<hr>`  | None.    |

## Props

No props of its own. Takes the standard props of an `<hr>`.

## Theme behavior

- Takes `--rule`: light gray on white, purple at 30% on light, white at 40% on purple, blue and green.
- Spans the full width of its container. Inside `Prose` that's the 68ch column.

## Examples

```tsx
<Prose>
    <Paragraph>Spring classes are full.</Paragraph>
    <Divider />
    <Paragraph>Summer registration opens in April.</Paragraph>
</Prose>
```

## Sanity mapping

None yet. It would be a new object type in `blockContent`.

## Accessibility

- Screen readers announce an `<hr>` as a separator. If the line is only decoration, add `aria-hidden="true"`.
- Don't use it in place of a heading to split sections.
