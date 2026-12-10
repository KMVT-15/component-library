# InputGroup

Joins an input to fixed text or buttons, so they read as one control: a domain before a path, a URL with a Copy button.

## Parts

| Part              | Element  | Children                                                                           |
| ----------------- | -------- | ---------------------------------------------------------------------------------- |
| `InputGroup`      | `<div>`  | One `Input` or `Select`, with `InputGroup.Text`s and `Button`s before or after it. |
| `InputGroup.Text` | `<span>` | Fixed text that's part of the value, like `kmvt15.org`.                            |

## Props

No props of their own. Each part takes the standard props of its element.

## Look

- The pieces touch, sharing their borders, with rounded corners only at the two ends.
- Buttons take the input's darker border, so the group reads as one control.
- `InputGroup.Text` is gray on off-white, so it reads as fixed.
- The input grows to fill the space. Text and buttons keep their natural width. Use medium buttons, so they match the input's 40px height.
- It fills a `Field`, and grows to share a `Row`.

## Examples

```tsx
<Field>
    <Field.Label>Redirect URL</Field.Label>
    <InputGroup>
        <InputGroup.Text>kmvt15.org</InputGroup.Text>
        <Input name="path" placeholder="/live" />
    </InputGroup>
</Field>
```

A read-only URL with actions:

```tsx
<InputGroup>
    <Input value={checkinUrl} readOnly aria-label="Check-in URL" />
    <Button variant="secondary" onClick={copy}>
        copy
    </Button>
    <Button variant="secondary" href={checkinUrl} target="_blank">
        open
    </Button>
</InputGroup>
```

## Accessibility

- `InputGroup.Text` is part of the label's text when the group is in a `Field`, so screen readers read "Redirect URL kmvt15.org".
- A `Field` names only its first control. Buttons in a group need their own clear labels: "copy", not an icon alone.
