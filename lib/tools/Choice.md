# Checkbox and Radio

A checkbox or radio button with its label beside it. Group radios, and related checkboxes, in a `Fieldset`.

## Parts

| Part       | Element                                    | Children        |
| ---------- | ------------------------------------------ | --------------- |
| `Checkbox` | `<label>` around `<input type="checkbox">` | The label text. |
| `Radio`    | `<label>` around `<input type="radio">`    | The label text. |

## Props

No props of their own. Each takes the standard props of an `<input>`, except `type`, and passes them to the input. `className` goes on the label.

## Look

- A 16px native control in purple, with ink body text beside it. Clicking the text toggles it too.
- `disabled` dims the control and its label to 60%.
- They keep their natural width, in a `Row` too.

## Examples

```tsx
<Checkbox name="show_pins" onChange={togglePins}>
    Show PINs
</Checkbox>
```

```tsx
<Fieldset>
    <Fieldset.Legend>Operators</Fieldset.Legend>
    <Radio name="mode" value="auto" defaultChecked>
        As the calendar says
    </Radio>
    <Radio name="mode" value="set">
        Choose operators
    </Radio>
</Fieldset>
```

## Accessibility

- The label wraps the input, so the text names it without ids.
- Radios with the same `name` form one group: arrow keys move between them. Always put them in a `Fieldset` with a legend, so screen readers say what the choice is about.
- The focus ring is a 2px blue outline around the control.
