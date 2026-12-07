# Nav

The site header: the logo on the left, links, dropdowns and buttons on the right, and a 3px purple rule underneath. From 768px up the items sit in a row and dropdowns float below their button. On phones a Menu button shows the items stacked in a panel below the header.

## Parts

| Part           | Element                                     | Children                                                                                                               |
| -------------- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `Nav`          | `<nav>`                                     | `Nav.Logo`, then `Nav.Items`. Its content sits in the same 72rem column as `Segment.Content`.                          |
| `Nav.Logo`     | `<a>`                                       | The logo artwork: an `<img>` or inline `<svg>`. It's sized to 40px tall (48px from 768px) unless you size it yourself. |
| `Nav.Items`    | the Menu `<button>` and a `<ul>`            | `Nav.Item`s and `Nav.Dropdown`s.                                                                                       |
| `Nav.Dropdown` | `<li>` with a `<button>` and a `<ul>`       | `Nav.Item`s with an `href`.                                                                                            |
| `Nav.Item`     | `<li>`, with an `<a>` when it has an `href` | The link text, or, without an `href`, anything else such as a `ButtonLink`.                                            |

## Props

| Part           | Prop         | Values     | Default    | Does                                                                      |
| -------------- | ------------ | ---------- | ---------- | ------------------------------------------------------------------------- |
| `Nav`          | `aria-label` | string     | `"Main"`   | Names the navigation landmark.                                            |
| `Nav.Item`     | `href`       | string     | none       | Makes the item a link. Without it, the children are rendered as they are. |
| `Nav.Item`     | `current`    | `boolean`  | `false`    | Marks the link as the current page (`aria-current="page"`).               |
| `Nav.Dropdown` | `label`      | React node | (required) | The dropdown button's text.                                               |
| `Nav.Dropdown` | `current`    | `boolean`  | `false`    | Highlights the button, for when the current page is one of its links.     |

`Nav`, `Nav.Logo` and `Nav.Items` also take the standard props of their element (`Nav.Items` passes them to its `<ul>`). `Nav.Item` passes the standard props of an `<a>` to its link and its `className` to the `<li>`. `Nav.Dropdown` takes a `className` for its `<li>`.

## Theme behavior

- The bar is always white: it sets `data-theme="white"` itself, whatever surrounds it.
- Top-level links and dropdown buttons are Brandon Grotesque 700, in ink, turning purple on hover. Links inside a dropdown are body text, on a light purple tint when hovered.
- The current page is purple, with a 3px bar under it from 768px up, or on the light purple tint on phones and inside dropdowns.
- A button inside `Nav.Item` keeps its own `theme`. On phones it's full width with a little room above it.
- The bar doesn't stick to the top of the page. Add `position: sticky; top: 0` with `className` or `style` if you want that.

## Behavior

- Dropdowns open on hover with a mouse from 768px up, and on click, tap, Enter or Space everywhere. A mouse click doesn't close a dropdown that hovering opened.
- A dropdown closes when the pointer leaves it (after 150ms, so the pointer can cross to the panel), when focus leaves it, or on a click outside it.
- Escape closes the innermost open dropdown or the phone menu and moves focus back to its button.
- The phone menu scrolls when it's taller than the screen.
- The component doesn't know the current URL. Pass `current` yourself, for example from `usePathname()` in Next.js.

## Examples

```tsx
<Nav>
    <Nav.Logo href="/">
        <img src={logoUrl} alt="KMVT 15 home" />
    </Nav.Logo>
    <Nav.Items>
        <Nav.Dropdown label="Get Involved" current>
            <Nav.Item href="/volunteer" current>
                Volunteer
            </Nav.Item>
            <Nav.Item href="/produce">Produce a Show</Nav.Item>
        </Nav.Dropdown>
        <Nav.Item href="/about">About</Nav.Item>
        <Nav.Item>
            <ButtonLink href="/watch">Watch</ButtonLink>
        </Nav.Item>
    </Nav.Items>
</Nav>
```

Two buttons at the end, and a sticky bar:

```tsx
<Nav style={{ position: "sticky", top: 0 }}>
    <Nav.Logo href="/">…</Nav.Logo>
    <Nav.Items>
        <Nav.Item href="/schedule">Schedule</Nav.Item>
        <Nav.Item>
            <ButtonLink href="/donate" variant="secondary">
                Donate
            </ButtonLink>
        </Nav.Item>
        <Nav.Item>
            <ButtonLink href="/watch">Watch</ButtonLink>
        </Nav.Item>
    </Nav.Items>
</Nav>
```

A dropdown label with an icon:

```tsx
<Nav.Dropdown
    label={
        <>
            <LiveIcon aria-hidden="true" /> Live
        </>
    }
>
    <Nav.Item href="/live/15">Channel 15</Nav.Item>
    <Nav.Item href="/live/26">Channel 26</Nav.Item>
</Nav.Dropdown>
```

## Sanity mapping

The `navigation` config's Nav Bar list and the `branding` config's logo, mapped by the site's `nav.js` today.

| Sanity            | Becomes                                                                                                               |
| ----------------- | --------------------------------------------------------------------------------------------------------------------- |
| `fullLogo`        | a `SanityImage` inside `Nav.Logo href="/"`, with `alt="KMVT 15 home"`                                                 |
| a `navLink` item  | `Nav.Item` with `href` from the `link` type, `current` when it matches the page                                       |
| a `dropdown` item | `Nav.Dropdown` with its `label`, `current` when one of its links matches; each link a `Nav.Item`                      |
| a `button` item   | `Nav.Item` holding a `ButtonLink` (`theme="purple"`, `variant` from `style`); skipped until it has a label and a link |

## Accessibility

- Give the logo image alt text that says where it goes, such as "KMVT 15 home".
- Use only one `Nav` with the default label per page. A second navigation needs its own `aria-label`.
- Dropdowns follow the WAI-ARIA disclosure pattern: each button has `aria-expanded` and `aria-controls`. They aren't menus, so arrow keys don't move between links; Tab does.
- Mark exactly one link as `current` per page.
- Nav uses React state, so it's a client component. It starts with `"use client"`, but the library is bundled into one file, which may drop that line. In Next.js, render it from a client component if the server complains.
