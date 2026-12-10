# Choices

A set of radio buttons shown as a row of pills, for picking one of a few short options: a format, a view.

## Parts

| Part             | Element                                 | Children                 |
| ---------------- | --------------------------------------- | ------------------------ |
| `Choices`        | `<fieldset>` with a hidden `<legend>`   | `Choices.Option`s.       |
| `Choices.Option` | `<label>` around `<input type="radio">` | The option's short name. |

## Props

| Part      | Prop     | Values | Default    | Does                                                              |
| --------- | -------- | ------ | ---------- | ----------------------------------------------------------------- |
| `Choices` | `legend` | string | (required) | What the choice is about. Screen readers read it; it isn't shown. |

`Choices` also takes the standard props of a `<fieldset>`. `Choices.Option` takes those of an `<input>`, except `type`: give every option the same `name`, and set `defaultChecked` or `checked` on one.

## Look

- Each option is a 32px pill with a light gray border and gray Brandon Grotesque 700 at 14px. The checked one is purple on a light purple tint with a purple border.
- Pills are 8px apart and wrap onto more lines when they don't fit.
- In a `Row` it keeps its natural width.

## Examples

```tsx
<Choices legend="Format">
    <Choices.Option name="preset" value="1080" defaultChecked>
        1080p
    </Choices.Option>
    <Choices.Option name="preset" value="720">
        720p
    </Choices.Option>
    <Choices.Option name="preset" value="mp3">
        Audio (MP3)
    </Choices.Option>
</Choices>
```

Switching views, controlled:

```tsx
<Choices legend="View">
    <Choices.Option
        name="view"
        value="calendar"
        checked={view === "calendar"}
        onChange={() => setView("calendar")}
    >
        Calendar
    </Choices.Option>
    <Choices.Option
        name="view"
        value="list"
        checked={view === "list"}
        onChange={() => setView("list")}
    >
        List
    </Choices.Option>
</Choices>
```

## Accessibility

- They're real radio buttons: Tab reaches the group, and arrow keys move between options.
- The legend is visually hidden, so the options must make sense on their own. If they don't, use a `Fieldset` with `Radio`s and a visible legend.
- The focused pill gets a 2px blue outline.
