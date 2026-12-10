# Icon

An icon from [Lucide](https://lucide.dev/icons), the set the staff dashboard already uses, sized and stroked to match the text around it. `@kmvt/ui/tools` exports the whole set as `icons`.

## Parts

| Part   | Element | Children |
| ------ | ------- | -------- |
| `Icon` | `<svg>` | None.    |

## Props

| Prop   | Values               | Default    | Does                                        |
| ------ | -------------------- | ---------- | ------------------------------------------- |
| `icon` | an icon from `icons` | (required) | Which icon: `icons.Download`, `icons.Copy`. |

It also takes the standard props of an `<svg>`, except Lucide's `size`, `strokeWidth` and `color`, which the look fixes.

## Look

- 1.25 times the text size, so it's 20px beside 16px text and 17.5px in a small button. The stroke is 2px at 24px and scales with it.
- It's drawn in the current text color, so it matches the button, link or line it's in.
- Beside text it sits centered on the lowercase letters.
- Find names on [lucide.dev/icons](https://lucide.dev/icons). The name there in PascalCase is the name in `icons`: "external-link" is `icons.ExternalLink`.

## Examples

In a button, before the label:

```tsx
<Button variant="secondary" href={fileUrl} download>
    <Icon icon={icons.Download} />
    save file
</Button>
```

An icon-only button, which needs a label:

```tsx
<Button
    variant="secondary"
    aria-label="Previous week"
    onClick={showPreviousWeek}
>
    <Icon icon={icons.ChevronLeft} />
</Button>
```

Beside text:

```tsx
<Item.Meta>
    <Icon icon={icons.Clock} /> since 5:58 PM
</Item.Meta>
```

## Accessibility

- Icons are hidden from screen readers by default (`aria-hidden="true"`). Next to words that say the same thing, that's what you want.
- An icon-only button needs an `aria-label` on the button, not on the icon.
- An icon that means something on its own, with no words beside it, needs `role="img"` and an `aria-label` on the `Icon`.
- Don't let an icon be the only sign of a status. Pair it with a word or a `Badge`.
