# Field and Fieldset

`Field` labels one control. `Fieldset` labels a group of them, such as checkboxes or radio buttons that answer one question.

## Parts

| Part              | Element      | Children                                                                                      |
| ----------------- | ------------ | --------------------------------------------------------------------------------------------- |
| `Field`           | `<label>`    | A `Field.Label`, then one control: an `Input`, `Textarea` or `Select`. Spaced with a 6px gap. |
| `Field.Label`     | `<span>`     | The label text.                                                                               |
| `Fieldset`        | `<fieldset>` | A `Fieldset.Legend`, then `Checkbox`es, `Radio`s or `Field`s. Spaced with an 8px gap.         |
| `Fieldset.Legend` | `<legend>`   | The group's label, such as the question.                                                      |

## Props

| Part                             | Prop       | Values  | Default | Does                                                           |
| -------------------------------- | ---------- | ------- | ------- | -------------------------------------------------------------- |
| `Field.Label`, `Fieldset.Legend` | `required` | boolean | `false` | Shows "(required)" after the text. Doesn't change the control. |

Each part also takes the standard props of its element.

## Theme behavior

- Labels and legends follow the section: Brandon Grotesque 700 at 0.875rem, in the text color. Ink on white and light, white on purple, blue and green.
- "(required)" is in body type at normal weight.
- Both fill the width of a `Form`.
- `Fieldset` removes the browser's border and padding.

## Examples

```tsx
<Field>
    <Field.Label required>Email</Field.Label>
    <Input type="email" name="email" autoComplete="email" required />
</Field>
```

A group of radio buttons:

```tsx
<Fieldset>
    <Fieldset.Legend required>Preferred Contact</Fieldset.Legend>
    <Radio name="contact" value="email" required>
        Email
    </Radio>
    <Radio name="contact" value="phone">
        Phone
    </Radio>
</Fieldset>
```

## Accessibility

- `Field` is a `<label>` around its control, so the label names the control without ids. Put only one control in it.
- `required` on a label is only the visible mark, and it's hidden from screen readers. Set `required` on the control too, so they announce it and the browser checks it.
- A `Fieldset.Legend` is read before each control in the group, so keep it short.
