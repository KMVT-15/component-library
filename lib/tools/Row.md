# Row

Puts its children side by side, 12px apart, wrapping onto more lines when they don't fit: buttons, filters, two fields next to each other, an input with its button.

## Parts

| Part  | Element | Children            |
| ----- | ------- | ------------------- |
| `Row` | `<div>` | Anything, in order. |

## Props

No props of its own. It takes the standard props of a `<div>`.

## Look

- `Field`s, `Fieldset`s, `Input`s, `Select`s and `Textarea`s grow to share the row, each at least 192px wide before they wrap. Buttons, checkboxes and radios keep their natural width.
- Children line up along their bottom edge, so inputs under labels of different lengths stay level, and a button sits level with the input beside it.
- To push a button to the far end, give it `style={{ marginLeft: "auto" }}`.

## Examples

An input with its button:

```tsx
<Row>
    <Input type="url" name="url" aria-label="Link" />
    <Button type="submit">download</Button>
</Row>
```

Two fields side by side:

```tsx
<Row>
    <Field>
        <Field.Label>First name</Field.Label>
        <Input name="first_name" />
    </Field>
    <Field>
        <Field.Label>Last name</Field.Label>
        <Input name="last_name" />
    </Field>
</Row>
```

A form's buttons:

```tsx
<Row>
    <Button type="submit">save</Button>
    <Button variant="text" onClick={cancel}>
        cancel
    </Button>
</Row>
```

## Accessibility

- It's a plain `<div>`. When it wraps, children keep their source order, so the tab order still matches what's on screen.
