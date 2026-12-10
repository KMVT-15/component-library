# Field and Fieldset

`Field` puts a label, a control and an optional hint or error together. `Fieldset` groups checkboxes, radios or fields under one legend.

## Parts

| Part              | Element      | Children                                                                                                         |
| ----------------- | ------------ | ---------------------------------------------------------------------------------------------------------------- |
| `Field`           | `<label>`    | A `Field.Label`, one control (`Input`, `Select` or `Textarea`), then a `Field.Hint` and `Field.Error` if needed. |
| `Field.Label`     | `<span>`     | The label text.                                                                                                  |
| `Field.Hint`      | `<span>`     | Help for filling it in: "Separate several with commas."                                                          |
| `Field.Error`     | `<span>`     | What's wrong with the value. Renders nothing when empty, so it can always be there.                              |
| `Fieldset`        | `<fieldset>` | A `Fieldset.Legend`, then `Checkbox`es, `Radio`s or `Field`s.                                                    |
| `Fieldset.Legend` | `<legend>`   | What the group is about.                                                                                         |

## Props

| Part                             | Prop       | Values  | Default | Does                                                           |
| -------------------------------- | ---------- | ------- | ------- | -------------------------------------------------------------- |
| `Field.Label`, `Fieldset.Legend` | `required` | boolean | `false` | Shows "(required)" after the text. Doesn't change the control. |

Each part also takes the standard props of its element.

## Look

- Labels and legends are gray Brandon Grotesque 700 at 14px. Hints are gray and errors red, both at 14px.
- A field's parts are 6px apart; a fieldset's controls 8px.
- In a `Stack` they fill the width. In a `Row` they grow to share it, at least 192px wide.
- `Fieldset` has no border or padding.

## Examples

```tsx
<Field>
    <Field.Label required>PIN</Field.Label>
    <Input name="pin" inputMode="numeric" required aria-invalid={hasPinError} />
    <Field.Hint>4 to 8 digits, unique to this operator.</Field.Hint>
    <Field.Error>{pinError}</Field.Error>
</Field>
```

## Accessibility

- `Field` is a `<label>` around its control, so its whole text names the control without ids, hint and error included. Put only one control in it.
- `Field.Error` has `role="alert"`, so screen readers announce it when it appears. Set `aria-invalid="true"` on the control too.
- `required` on a label is only the visible mark, and it's hidden from screen readers. Set `required` on the control too, so they announce it and the browser checks it.
