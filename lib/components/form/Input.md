# Input, Textarea and Select

Form controls. `Input` takes every `type` an `<input>` has except `checkbox` and `radio`, which have their own components (see [Checkbox and Radio](Choice.md)). Put each one in a [Field](Field.md) so it has a label.

## Parts

| Part       | Element      | Children                                           |
| ---------- | ------------ | -------------------------------------------------- |
| `Input`    | `<input>`    | None.                                              |
| `Textarea` | `<textarea>` | None. Set its text with `defaultValue` or `value`. |
| `Select`   | `<select>`   | `<option>`s and `<optgroup>`s.                     |

## Props

| Part       | Prop   | Values                           | Default  | Does                           |
| ---------- | ------ | -------------------------------- | -------- | ------------------------------ |
| `Input`    | `type` | any `<input>` type but the above | `"text"` | The kind of input.             |
| `Textarea` | `rows` | number                           | `5`      | Its starting height, in lines. |

Each part also takes the standard props of its element: `name`, `required`, `placeholder`, `autoComplete`, `multiple` and so on.

## Theme behavior

- Text boxes are always white with ink text: every `Input` type that takes typing or picking (`text`, `email`, `tel`, `url`, `password`, `search`, `number`, `date`, `time`, `datetime-local`, `month`, `week`), plus `Textarea` and `Select`. They set `data-theme="white"` themselves, so they look the same on any section.
- Their 1px border is ink mixed half with white, so it has 3:1 contrast against a white section. Corners are 6px, and they're at least 44px tall.
- Focus turns the border purple with a soft purple ring, over 150ms, or at once with reduced motion.
- `file`, `range` and `color` follow the section instead. The file button is an outline in the heading color, with a lowercase Brandon label. The range slider and the browser's checkmarks use the heading color too.
- Disabled controls are faded to 60%.
- Text boxes fill their container's width. `Textarea` can be resized taller.

## Examples

```tsx
<Field>
    <Field.Label>Phone Number</Field.Label>
    <Input type="tel" name="phone" autoComplete="tel" />
</Field>
```

```tsx
<Field>
    <Field.Label>Subject</Field.Label>
    <Select name="subject" defaultValue="">
        <option value="">Choose one</option>
        <option>Classes</option>
        <option>Broadcasting an event</option>
    </Select>
</Field>
```

```tsx
<Field>
    <Field.Label>Upload Your Show</Field.Label>
    <Input type="file" name="show" accept="video/*" />
</Field>
```

## Accessibility

- Every control needs a label. A placeholder isn't one: it disappears when people type.
- Set `autoComplete` on fields about the person (`name`, `email`, `tel`), so browsers can fill them in.
- With a `Select` that's `required`, start on an empty option such as "Choose one", so leaving it alone fails the check.
