# Checkbox and Radio

A checkbox or radio button with its label beside it. Group them in a [Fieldset](Field.md) that asks the question.

## Parts

| Part       | Element                                       | Children        |
| ---------- | --------------------------------------------- | --------------- |
| `Checkbox` | `<label>` around an `<input type="checkbox">` | The label text. |
| `Radio`    | `<label>` around an `<input type="radio">`    | The label text. |

## Props

No props of their own. `className` goes on the `<label>`; every other standard prop of an `<input>` goes on the input: `name`, `value`, `checked`, `defaultChecked`, `required` and so on.

## Theme behavior

- The label follows the section's text color, at body size.
- The box or circle uses the browser's own control, colored with `accent-color` in the heading color: purple on white and light, white on purple, blue and green.
- The label is only as wide as its text, so clicking beside it does nothing. Long labels wrap beside the box.
- Disabled ones are faded to 60%.

## Examples

```tsx
<Checkbox name="newsletter" value="yes">
    Send me the monthly newsletter
</Checkbox>
```

```tsx
<Fieldset>
    <Fieldset.Legend>Interests</Fieldset.Legend>
    <Checkbox name="interests" value="studio">
        Studio production
    </Checkbox>
    <Checkbox name="interests" value="field">
        Field production
    </Checkbox>
</Fieldset>
```

## Accessibility

- The label is the whole `<label>`, so clicking the text toggles it too.
- Give radio buttons in a group the same `name`, so arrow keys move between them and only one can be chosen.
- Browsers can't require "at least one" of a group of checkboxes. Check that yourself if you need it.
