# InputGroup

Joins an input to fixed text, so they read as one control: a domain before a path. For buttons beside an input, use a `Row`.

## Parts

| Part              | Element  | Children                                                             |
| ----------------- | -------- | -------------------------------------------------------------------- |
| `InputGroup`      | `<div>`  | One `Input` or `Select`, with `InputGroup.Text`s before or after it. |
| `InputGroup.Text` | `<span>` | Fixed text that's part of the value, like `kmvt15.org`.              |

## Props

No props of their own. Each part takes the standard props of its element.

## Look

- The pieces touch, sharing their borders, with rounded corners only at the two ends.
- `InputGroup.Text` is gray on off-white, so it reads as fixed.
- The input grows to fill the space. Text keeps its natural width.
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

A read-only URL with actions is a `Row`, not a group, so the buttons stand apart:

```tsx
<Row>
    <Input value={checkinUrl} readOnly aria-label="Check-in URL" />
    <Button variant="secondary" onClick={copy}>
        copy
    </Button>
    <Button variant="secondary" href={checkinUrl} target="_blank">
        open
    </Button>
</Row>
```

## Accessibility

- `InputGroup.Text` is part of the label's text when the group is in a `Field`, so screen readers read "Redirect URL kmvt15.org".
- A `Field` names only its first control, so keep buttons outside the `Field` and give them their own clear labels.
