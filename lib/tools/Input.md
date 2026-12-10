# Input, Select and Textarea

Text controls: a one-line input, a dropdown and a multi-line box. Put each in a `Field` with a label.

## Parts

| Part       | Element      | Children     |
| ---------- | ------------ | ------------ |
| `Input`    | `<input>`    | None.        |
| `Select`   | `<select>`   | `<option>`s. |
| `Textarea` | `<textarea>` | None.        |

## Props

| Part       | Prop   | Values | Default  | Does                 |
| ---------- | ------ | ------ | -------- | -------------------- |
| `Input`    | `type` | string | `"text"` | The input's type.    |
| `Textarea` | `rows` | number | `4`      | Its starting height. |

Each also takes the standard props of its element. For checkboxes and radios use `Checkbox` and `Radio`.

## Look

- White, 40px tall, with a 1px gray border and 6px corners. Text is Futura PT at 16px.
- On focus the border turns purple with a soft purple ring.
- `aria-invalid="true"` turns the border red. `disabled` dims it to 60%.
- They fill their `Field`. In a `Row` they grow to share the space, at least 192px wide.
- A `Textarea` can be resized taller, but not wider.

## Examples

```tsx
<Field>
    <Field.Label>Sends visitors to</Field.Label>
    <Input type="url" name="target" placeholder="youtube.com/@KMVT15" />
</Field>
```

```tsx
<Field>
    <Field.Label>Location</Field.Label>
    <Select name="location">
        <option value="">All locations</option>
        <option value="1">Sunnyvale City Council</option>
    </Select>
</Field>
```

## Accessibility

- Every control needs a label: a `Field` around it, or `aria-label` when it stands alone, like a search box in a `Row`.
- Don't use a placeholder as the label. It disappears as soon as someone types.
- Set `aria-invalid="true"` along with a `Field.Error`, so screen readers announce the control as invalid.
