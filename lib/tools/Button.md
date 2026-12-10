# Button

A button for actions, or a link styled as one when it has an `href`. Labels are lowercase Brandon Grotesque 700.

## Parts

| Part     | Element                             | Children                                                                      |
| -------- | ----------------------------------- | ----------------------------------------------------------------------------- |
| `Button` | `<button>`, or `<a>` with an `href` | The label, with an `Icon` before or after it if you like, or an `Icon` alone. |

## Props

| Prop      | Values                                        | Default     | Does                                                                                                                                                                                    |
| --------- | --------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `variant` | `"primary"` `"secondary"` `"danger"` `"text"` | `"primary"` | `primary` is purple, for the main action. `secondary` is solid light gray. `danger` is red, for deleting. `text` is gray text with no box, for small actions like "remove" or "cancel". |
| `size`    | `"medium"` `"small"`                          | `"medium"`  | `medium` is 40px tall. `small` is 32px, for buttons inside items, table rows and toolbars.                                                                                              |
| `href`    | string                                        | none        | Renders an `<a>` instead of a `<button>`. Use it whenever the button goes to another page or downloads a file.                                                                          |

Without `href` it takes the standard props of a `<button>`; with one, those of an `<a>`.

## Look

- The label is lowercased by CSS, so "Save File" shows as "save file".
- Hover darkens `primary` and `danger`, darkens `secondary`, and turns `text` ink.
- `disabled` or `aria-disabled="true"` dims it to 50% and stops the hover.
- `aria-busy="true"` adds a spinner after the label, for while something it started is in progress. With reduced motion the spinner turns slowly instead of stopping.
- Buttons have no border, so they read as something to press, beside inputs, which do.
- The focus ring is a 2px blue outline 2px outside the button.
- An `Icon` sits 8px from the label. A button with an `aria-label` and an `Icon`, the icon-only kind, is square: 40px, or 32px when small.

## Examples

```tsx
<Button type="submit">save</Button>
```

Saving, then done:

```tsx
<Button type="submit" aria-busy={isSaving} aria-disabled={isSaving}>
    save
</Button>
```

Small actions in a row:

```tsx
<Row>
    <Button size="small" variant="secondary" onClick={rename}>
        rename
    </Button>
    <Button size="small" variant="danger" onClick={confirmDelete}>
        delete
    </Button>
</Row>
```

A download, with an icon:

```tsx
<Button variant="secondary" href={fileUrl} download>
    <Icon icon={icons.Download} />
    save file
</Button>
```

An icon-only button:

```tsx
<Button
    variant="secondary"
    aria-label="Previous week"
    onClick={showPreviousWeek}
>
    <Icon icon={icons.ChevronLeft} />
</Button>
```

## Accessibility

- It defaults to `type="button"`, so it never submits a form by accident. Set `type="submit"` on the button that should.
- Use one `primary` button per form or dialog.
- While busy, set `aria-disabled` too and ignore clicks in your handler. Avoid `disabled`, which drops keyboard focus from the button. Screen readers don't announce `aria-busy` alone, so show a status message as well.
- A button with only an icon or a symbol needs an `aria-label` such as "Previous week".
