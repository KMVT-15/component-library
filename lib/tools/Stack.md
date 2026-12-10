# Stack

Stacks its children vertically, 16px apart: form fields, a list of items, a notice above a form.

## Parts

| Part    | Element | Children            |
| ------- | ------- | ------------------- |
| `Stack` | `<div>` | Anything, in order. |

## Props

No props of its own. It takes the standard props of a `<div>`.

## Look

- Children fill its width and lose their own vertical margins, so the 16px gap is the only space between them.
- It's a CSS grid, not a flexbox, so `Field`s and `Input`s inside it stay at their natural height.

## Examples

```tsx
<form onSubmit={save}>
    <Stack>
        <Field>
            <Field.Label>Name</Field.Label>
            <Input name="name" />
        </Field>
        <Row>
            <Button type="submit">save</Button>
        </Row>
    </Stack>
</form>
```

## Accessibility

- It's a plain `<div>` and adds nothing for screen readers. For a list of things, put a `<ul>` inside it or give it `role="list"`.
