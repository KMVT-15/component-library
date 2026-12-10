# Page

The main content of a tool page: a centered column that sets the body type and spaces its children 32px apart. Start it with a `Page.Header`.

## Parts

| Part           | Element    | Children                                                                                                 |
| -------------- | ---------- | -------------------------------------------------------------------------------------------------------- |
| `Page`         | `<main>`   | A `Page.Header`, then the page's content: `Notice`s, `Stack`s, forms.                                    |
| `Page.Header`  | `<header>` | A `Page.Label` (optional), a `Page.Title`, a `<p>` description (optional) and `Page.Actions` (optional). |
| `Page.Label`   | `<p>`      | The tool's name, shown small above the title on multi-page tools: "Control Room Check-in".               |
| `Page.Title`   | `<h1>`     | The page's name: "Dashboard".                                                                            |
| `Page.Actions` | `<div>`    | Buttons, filters or a short summary for the whole page.                                                  |

## Props

| Part   | Prop    | Values              | Default  | Does                                                                               |
| ------ | ------- | ------------------- | -------- | ---------------------------------------------------------------------------------- |
| `Page` | `width` | `"wide"` `"narrow"` | `"wide"` | `wide` is 72rem, for dashboards and tables. `narrow` is 42rem, for one-form tools. |

Each part also takes the standard props of its element.

## Look

- Body text is Futura PT at 16px in ink. The title is purple Brandon Grotesque 700, 28px on phones up to 36px; the label is small gray Brandon above it.
- `Page.Actions` sit at the right of the title from 768px, lined up with its bottom, and below it on phones.
- The page has 16px side gutters, 32px above (48px from 768px) and 64px below.
- Children lose their own vertical margins, so the 32px gap is the only space between them.

## Examples

A one-form tool:

```tsx
<Page width="narrow">
    <Page.Header>
        <Page.Title>Redirects</Page.Title>
        <p>Choose where redirect URLs on kmvt15.org send visitors.</p>
    </Page.Header>
    <Stack>…</Stack>
</Page>
```

A page in a multi-page tool, under a `Header`:

```tsx
<Header>…</Header>
<Page>
    <Page.Header>
        <Page.Label>Control Room Check-in</Page.Label>
        <Page.Title>Operators</Page.Title>
        <Page.Actions>
            <Button>add operator</Button>
        </Page.Actions>
    </Page.Header>
    …
</Page>
```

## Accessibility

- `Page` is the `<main>` landmark. Use one per page.
- `Page.Title` is the page's only `<h1>`. Use `<h2>` for sections below it.
- The label comes before the title in the source, so screen readers read "Control Room Check-in, Operators".
