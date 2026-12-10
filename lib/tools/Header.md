# Header

The bar across the top of a multi-page tool: the KMVT 15 logo on the left, links to the tool's pages on the right, and a purple rule underneath. One-page tools don't need it.

## Parts

| Part          | Element                   | Children                                     |
| ------------- | ------------------------- | -------------------------------------------- |
| `Header`      | `<header>` with a `<nav>` | A `Header.Logo`, then `Header.Link`s.        |
| `Header.Logo` | `<a>`                     | None. It draws the horizontal `Logo` itself. |
| `Header.Link` | `<a>`                     | The page's name.                             |

## Props

| Part          | Prop         | Values  | Default          | Does                                                        |
| ------------- | ------------ | ------- | ---------------- | ----------------------------------------------------------- |
| `Header`      | `aria-label` | string  | `"Main"`         | Names the navigation landmark.                              |
| `Header.Logo` | `href`       | string  | `"/"`            | Where the logo goes: the tool's home page.                  |
| `Header.Logo` | `aria-label` | string  | `"KMVT 15 home"` | The logo link's name for screen readers.                    |
| `Header.Link` | `current`    | boolean | `false`          | Marks the link as the current page (`aria-current="page"`). |

`Header` passes the standard props of a `<nav>` to its `<nav>`. `Header.Logo` and `Header.Link` take those of an `<a>`.

## Look

- Always white, with a 3px purple rule along the bottom. Its content sits in the same 72rem column as a wide `Page`.
- The logo is purple. Links are gray Brandon Grotesque 700, turning ink on a light gray when hovered.
- The current page is purple on a light purple tint.
- The logo is 28px tall, 24px under 640px. Under 640px the links sit on their own line below it, and wrap if they still don't fit.

## Examples

```tsx
<Header>
    <Header.Logo />
    <Header.Link href="/" current>
        Dashboard
    </Header.Link>
    <Header.Link href="/calendar">Calendar</Header.Link>
    <Header.Link href="/log">Log</Header.Link>
</Header>
```

## Accessibility

- Mark exactly one link as `current` per page.
- The logo art is hidden from screen readers, and the link is named by its `aria-label` instead.
- Use only one `Header` per page.
