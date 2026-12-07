# Form

A form: its fields stacked with a 20px gap, up to 36rem wide. It's a plain `<form>`, so it posts or submits however you set it up.

## Parts

| Part   | Element  | Children                                                                                         |
| ------ | -------- | ------------------------------------------------------------------------------------------------ |
| `Form` | `<form>` | `Field`s, `Fieldset`s, `Checkbox`es, and a submit `Button` or a `ButtonRow`, as direct children. |

## Props

No props of its own. Takes the standard props of a `<form>`: `action`, `method`, `onSubmit` and so on.

## Theme behavior

- Follows the theme around it. It sets no colors.
- Fields and fieldsets fill its width. Anything else, such as a button, keeps its own width on the left.
- Sits on its container's left edge. In a `Prose` it's spaced like the other children, and a centered or right-aligned `Prose` moves it to match.
- Its labels and text stay left-aligned, whatever the alignment around it.

## Examples

```tsx
<Form method="post" action="/contact">
    <Field>
        <Field.Label required>Name</Field.Label>
        <Input name="name" autoComplete="name" required />
    </Field>
    <Field>
        <Field.Label required>Email</Field.Label>
        <Input type="email" name="email" autoComplete="email" required />
    </Field>
    <Field>
        <Field.Label required>Message</Field.Label>
        <Textarea name="message" required />
    </Field>
    <Button type="submit">Send Message</Button>
</Form>
```

On a purple section, with a white button:

```tsx
<Segment theme="purple">
    <Segment.Content>
        <Form>
            …
            <Button type="submit" theme="white">
                Sign Up
            </Button>
        </Form>
    </Segment.Content>
</Segment>
```

## Accessibility

- Give every control a visible label: a `Field` with a `Field.Label`, a `Checkbox` or `Radio` with text, or a `Fieldset` with a `Fieldset.Legend`.
- Errors use the browser's own validation messages. Set `required`, `type`, `pattern` and so on, on the controls themselves.
