# Button and ButtonLink

A button for actions, or a link styled as one. Both have a Brandon Grotesque 700 label, 6px corners and a 44px height. Use one primary button per view.

## Parts

| Part         | Element    | Children                                                    |
| ------------ | ---------- | ----------------------------------------------------------- |
| `Button`     | `<button>` | The label.                                                  |
| `ButtonLink` | `<a>`      | The label. Use it whenever the button goes to another page. |

## Props

| Prop      | Values                                            | Default     | Does                                                                                                                                                   |
| --------- | ------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `theme`   | `"white"` `"light"` `"purple"` `"blue"` `"green"` | `"purple"`  | The button's color.                                                                                                                                    |
| `variant` | `"primary"` `"secondary"`                         | `"primary"` | `primary` fills with the theme color and uses its text color for the label. `secondary` is an outline: a border and label in the theme color, no fill. |

`Button` also takes the standard props of a `<button>`; `ButtonLink` those of an `<a>`.

## Theme behavior

- A button's colors come only from its own `theme`. It never follows the section or card it sits in (see AGENTS.md). Choose the theme for its background:
    - On white and light sections: `theme="purple"`.
    - On purple, blue and green sections: `theme="white"`.
- `secondary` with `theme="white"` is a white outline, so it only shows on colored sections. On white sections use `theme="purple"` for a purple outline.
- Hover darkens a primary fill slightly, or tints a secondary outline's background.
- The focus ring sits 4px inside the button in the label color, so it shows on any background.
- Uses `border-box` sizing, so it's 44px tall whatever CSS reset the site uses.

## Examples

```tsx
<Button theme="purple" onClick={openSignup}>
    Sign Up
</Button>
```

On a purple section, with a secondary next to it:

```tsx
<ButtonRow>
    <ButtonLink href="/live" theme="white">
        Watch Live
    </ButtonLink>
    <ButtonLink href="/schedule" theme="white" variant="secondary">
        Our Schedule
    </ButtonLink>
</ButtonRow>
```

A form's submit button:

```tsx
<Button type="submit">Send</Button>
```

## Sanity mapping

The `button` object in rich text renders as a `ButtonLink`.

| Sanity field                    | Prop                                                                        |
| ------------------------------- | --------------------------------------------------------------------------- |
| `label`                         | the children                                                                |
| `link` (a page or URL)          | `href`, resolved like [Link](content/Link.md)                               |
| `style`                         | `variant`                                                                   |
| (from the block's `background`) | `theme`: `"purple"` on white and light, `"white"` on purple, blue and green |

Skip a button until it has both a label and a link.

## Accessibility

- Use `Button` for actions on the page and `ButtonLink` for going somewhere. Screen readers announce them differently.
- A `<button>` defaults to `type="submit"` inside a form. Set `type="button"` when it shouldn't submit.
- Check contrast when choosing a theme: white labels on green are only 3.4:1.
