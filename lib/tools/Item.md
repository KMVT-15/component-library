# Item

A card for one thing in a list: a redirect, a download, a location. A title and a line of details on the left, actions on the right, and anything else full width below. An optional `tone` adds a colored bar along the left edge.

## Parts

| Part           | Element                | Children                                                                      |
| -------------- | ---------------------- | ----------------------------------------------------------------------------- |
| `Item`         | `<div>`                | Any of the parts below, plus anything else: fields, a `Progress`, a `Notice`. |
| `Item.Title`   | `<h3>` (or `h2`, `h4`) | The thing's name. A `Badge` can follow the text inside it.                    |
| `Item.Meta`    | `<p>`                  | One line of details: "1080p · 42% · 2m 05s left".                             |
| `Item.Actions` | `<div>`                | `Button`s, usually `size="small"`.                                            |

## Props

| Part         | Prop    | Values                                                  | Default | Does                                                          |
| ------------ | ------- | ------------------------------------------------------- | ------- | ------------------------------------------------------------- |
| `Item`       | `tone`  | `"neutral"` `"info"` `"success"` `"warning"` `"danger"` | none    | Adds a 4px bar in the tone's color along the left edge.       |
| `Item.Title` | `level` | `2` `3` `4`                                             | `3`     | The heading level. Pick the one that fits the page's outline. |

Each part also takes the standard props of its element.

## Look

- White with a 1px light gray border, 8px corners and 16px padding. Parts are 12px apart, except the meta line, which sits right under the title.
- The title is ink Brandon Grotesque 700 at 18px. The meta line is gray at 14px with tabular numbers.
- From 640px, when there's a title, `Item.Actions` sits at the right, centered beside the title and meta. On phones, and in items without a title, the actions stay where they are in the source, at the left.
- Everything other than the title, meta and actions spans the full width, in source order.
- Long titles and details wrap anywhere, so URLs don't overflow.

## Examples

A download in progress:

```tsx
<Item>
    <Item.Title>KMVT 15 Council Meeting, Oct 27</Item.Title>
    <Item.Meta>1080p · 42% · 3.1 MB/s · 2m 05s left</Item.Meta>
    <Item.Actions>
        <Button size="small" variant="text">
            cancel
        </Button>
    </Item.Actions>
    <Progress value={42} max={100} aria-label="Download progress" />
</Item>
```

A location with a status:

```tsx
<Item tone="danger">
    <Item.Title>
        Sunnyvale City Council <Badge tone="danger">Late</Badge>
    </Item.Title>
    <Item.Meta>Regular Meeting · call time 6:30 PM</Item.Meta>
</Item>
```

A form card with no title. Wrap the `Item` in the `<form>`:

```tsx
<form onSubmit={save}>
    <Item>
        <Field>…</Field>
        <Item.Actions>
            <Button size="small" type="submit">
                save
            </Button>
        </Item.Actions>
    </Item>
</form>
```

Stack items in a `Stack`.

## Accessibility

- The tone bar is decoration. Say the status in text too, with a `Badge` or in the meta line.
- Pick `level` so headings don't skip: `3` under a section's `<h2>`, `2` when items sit right under the page title.
- For a list of items, give the `Stack` `role="list"` and each `Item` `role="listitem"`, so screen readers announce how many there are.
