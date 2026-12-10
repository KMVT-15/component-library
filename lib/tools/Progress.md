# Progress

A thin bar showing how far along something is, like a download. Without a `value` it shows a faint full bar, for work that has started but can't say how far it's got.

## Parts

| Part       | Element      | Children |
| ---------- | ------------ | -------- |
| `Progress` | `<progress>` | None.    |

## Props

No props of its own. It takes the standard props of a `<progress>`:

| Prop    | Values | Default | Does                                                  |
| ------- | ------ | ------- | ----------------------------------------------------- |
| `value` | number | none    | How far along it is. Leave it out when you can't say. |
| `max`   | number | `1`     | The value when it's done. Pass `100` for percentages. |

## Look

- 4px tall and full width, with round ends. The filled part is purple on a light gray track.
- Without a `value` the whole bar is a faint purple.
- The fill slides to its new width over 200ms in Chrome and Safari, and jumps with reduced motion.

## Examples

```tsx
<Progress value={job.percent} max={100} aria-label="Download progress" />
```

While looking up the video, before there's a percentage:

```tsx
<Progress aria-label="Download progress" />
```

## Accessibility

- It's a native progress bar, so screen readers announce its percentage. Give it an `aria-label`.
- Screen readers don't announce changes as it fills. Say when something finishes in text too, such as the item's meta line.
