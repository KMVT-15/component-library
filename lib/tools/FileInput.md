# FileInput

Picks files to upload. It's a native `<input type="file">`, so it works in a plain `<form>`, takes `name`, `accept`, `multiple` and `required`, and sends its files with the form.

## Parts

| Part        | Element                                                       | Children |
| ----------- | ------------------------------------------------------------- | -------- |
| `FileInput` | `<input type="file">`, inside a `<div>` in the `drop` variant | None.    |

## Props

| Prop      | Values              | Default    | Does                                                                                                                  |
| --------- | ------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------- |
| `variant` | `"button"` `"drop"` | `"button"` | `button` is a compact "choose file" button with the chosen name beside it. `drop` is a large area to drag files onto. |

It also takes the standard props of an `<input>`, except `type`. In the `drop` variant, `className` goes on the area, and every other prop on the input.

## Look

- `button`: a gray "choose file" button, the same as a secondary `Button`, with the chosen file's name, or "No file chosen", in gray beside it. The browser writes that text, in the visitor's language. It fills a `Field` and grows to share a `Row`.
- `drop`: a white area with a dashed border, a purple upload icon and "Drop a file here, or click to choose" ("files" with `multiple`). Hovering or dragging a file over it turns the border purple on a faint purple tint.
- After a choice, the `drop` area lists each file's name and size.
- `aria-invalid="true"` turns the drop area's border red. `disabled` dims either variant to 50%.
- The focus ring is a 2px blue outline 2px outside the button or the area.

## Examples

A single file in a form:

```tsx
<Field>
    <Field.Label required>Schedule</Field.Label>
    <FileInput name="schedule" accept=".csv" required />
    <Field.Hint>A CSV exported from the operations calendar.</Field.Hint>
</Field>
```

Several files, dragged in:

```tsx
<Field>
    <Field.Label>Recordings</Field.Label>
    <FileInput variant="drop" name="recordings" accept="video/*" multiple />
</Field>
```

Reading the files yourself, in a client component:

```tsx
<FileInput
    variant="drop"
    aria-label="Redirects to import"
    accept=".csv"
    onChange={(event) => importRedirects(event.target.files)}
/>
```

## Accessibility

- Put it in a `Field`, or give it an `aria-label`. In a `Field`, the drop area's prompt and file list become part of the name, which reads fine.
- The drop area's file list is a polite live region, so screen readers announce the chosen files.
- Dragging is only a shortcut. Clicking, or Space on the focused input, opens the file picker in both variants.
- Say what's accepted in a `Field.Hint`. `accept` only filters the picker; check the files yourself on the server.
- The drop area keeps its file list after the form is reset. Remount it, for example by changing its `key`, to clear it.
