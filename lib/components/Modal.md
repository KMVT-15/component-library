# Modal

A dialog over the page, for a success message, a confirmation or anything else that needs an answer before the visitor goes on. It's a native `<dialog>` opened with `showModal()`: the page behind is dimmed and can't be clicked or tabbed to until it closes.

## Parts

| Part    | Element    | Children                                                                                             |
| ------- | ---------- | ---------------------------------------------------------------------------------------------------- |
| `Modal` | `<dialog>` | `Paragraph`s and a `ButtonRow`, stacked 16px apart below the heading. It renders the heading itself. |

## Props

| Prop      | Values     | Default    | Does                                                                                                        |
| --------- | ---------- | ---------- | ----------------------------------------------------------------------------------------------------------- |
| `open`    | `boolean`  | (required) | Opens or closes it.                                                                                         |
| `onClose` | function   | (required) | Called whenever it closes, including on Escape. Set your `open` state to `false` here, or Escape breaks it. |
| `heading` | React node | (required) | The title, a level 2 heading at the h3 size. It also names the dialog for screen readers.                   |

It also takes the standard props of a `<dialog>`, except `open`, such as `role` and `className`.

## Theme behavior

- Has no `theme` prop. It's always white: a fixed look, so it sets `data-theme="white"` itself, whatever the page or section around it. Give its buttons `theme="purple"`.
- It's 32rem wide at most, with 8px corners and a shadow, centered on the screen. Its padding is 24px, 32px from 640px.
- The backdrop is ink at 50%. It's a fixed color, not a theme variable, since it covers the whole page whatever the sections under it.
- Text and buttons are left-aligned, even when the modal is rendered inside a centered `Prose`.
- It scrolls when it's taller than the screen.

## Behavior

- Escape closes it, and so do your own buttons, by setting `open` to `false`. Clicking the backdrop doesn't, so a confirmation can't be dismissed by a stray click.
- It's a client component (`"use client"`), since opening a modal takes state. The page that renders it can still be a server component if the state lives in a small client component around it.

## Examples

A success message after a form is sent:

```tsx
const [isSent, setIsSent] = useState(false);

<Modal
    open={isSent}
    onClose={() => setIsSent(false)}
    heading="Thanks for Your Message"
>
    <Paragraph>We'll get back to you within two business days.</Paragraph>
    <ButtonRow>
        <Button onClick={() => setIsSent(false)}>ok</Button>
    </ButtonRow>
</Modal>;
```

A confirmation, with the safe choice first so it gets focus:

```tsx
<Modal
    role="alertdialog"
    open={isConfirming}
    onClose={() => setIsConfirming(false)}
    heading="Cancel Your Class Signup?"
>
    <Paragraph>Your spot will go to the next person on the waitlist.</Paragraph>
    <ButtonRow>
        <Button onClick={() => setIsConfirming(false)}>keep my spot</Button>
        <Button variant="secondary" onClick={cancelSignup}>
            cancel signup
        </Button>
    </ButtonRow>
</Modal>
```

## Accessibility

- Opening moves focus to the first button or link inside, and closing moves it back to what had it before. Put the safe choice first, or give the one that should have focus `autoFocus`.
- Always include a button that closes it. Escape isn't obvious, and phones have no Escape key.
- Use `role="alertdialog"` for confirmations and warnings that interrupt the visitor. Leave the default `dialog` role for success messages.
- The heading names the dialog (`aria-labelledby`), so keep it short and specific.
