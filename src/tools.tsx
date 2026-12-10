import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import {
    Button,
    Checkbox,
    Field,
    Fieldset,
    Header,
    Input,
    Link,
    Logo,
    Notice,
    Page,
    Radio,
    Row,
    Select,
    Stack,
    Textarea,
} from "../lib/tools";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Header>
            <Header.Logo />
            <Header.Link href="#" current>
                Dashboard
            </Header.Link>
            <Header.Link href="#">Calendar</Header.Link>
            <Header.Link href="#">Operators</Header.Link>
            <Header.Link href="#">Log</Header.Link>
        </Header>

        <Page>
            <Page.Header>
                <Page.Label>Control Room Check-in</Page.Label>
                <Page.Title>Operators</Page.Title>
                <p>
                    Everyone who can check in, and the PIN they use. See the{" "}
                    <Link href="#">full log</Link> for past check-ins.
                </p>
                <Page.Actions>
                    <Checkbox>Show PINs</Checkbox>
                    <Button>add operator</Button>
                </Page.Actions>
            </Page.Header>

            <Stack>
                <Notice>Nobody has checked in at Mountain View yet.</Notice>
                <Notice tone="info">The calendar syncs every 5 minutes.</Notice>
                <Notice tone="success">Saved Alex Kim.</Notice>
                <Notice tone="warning">
                    Saving makes this a production: the dashboard will expect
                    someone there at this time.
                </Notice>
                <Notice tone="danger">
                    That PIN is already used by another operator.
                </Notice>
            </Stack>

            <form>
                <Stack>
                    <Row>
                        <Field>
                            <Field.Label required>First name</Field.Label>
                            <Input name="first_name" required />
                        </Field>
                        <Field>
                            <Field.Label>Last name</Field.Label>
                            <Input name="last_name" />
                        </Field>
                    </Row>
                    <Field>
                        <Field.Label>Nicknames</Field.Label>
                        <Input name="calendar_names" placeholder="e.g. AJ" />
                        <Field.Hint>
                            Other names the operations calendar uses for them.
                            Separate several with commas.
                        </Field.Hint>
                    </Field>
                    <Field>
                        <Field.Label required>PIN</Field.Label>
                        <Input
                            name="pin"
                            inputMode="numeric"
                            defaultValue="12"
                            aria-invalid
                        />
                        <Field.Error>PIN must be 4 to 8 digits.</Field.Error>
                    </Field>
                    <Field>
                        <Field.Label>Home location</Field.Label>
                        <Select name="location">
                            <option>Sunnyvale City Council</option>
                            <option>Mountain View City Council</option>
                        </Select>
                    </Field>
                    <Field>
                        <Field.Label>Notes</Field.Label>
                        <Textarea name="notes" />
                    </Field>
                    <Fieldset>
                        <Fieldset.Legend>Operators</Fieldset.Legend>
                        <Radio name="mode" value="auto" defaultChecked>
                            As the calendar says
                        </Radio>
                        <Radio name="mode" value="set">
                            Choose operators
                        </Radio>
                    </Fieldset>
                    <Row>
                        <Button type="submit">save</Button>
                        <Button variant="text">cancel</Button>
                        <Button variant="danger" style={{ marginLeft: "auto" }}>
                            delete
                        </Button>
                    </Row>
                </Stack>
            </form>

            <Stack>
                <Row>
                    <Button>primary</Button>
                    <Button variant="secondary">secondary</Button>
                    <Button variant="danger">danger</Button>
                    <Button variant="text">text</Button>
                    <Button aria-busy aria-disabled>
                        saving
                    </Button>
                    <Button disabled>disabled</Button>
                </Row>
                <Row>
                    <Button size="small">primary</Button>
                    <Button size="small" variant="secondary">
                        secondary
                    </Button>
                    <Button size="small" variant="danger">
                        danger
                    </Button>
                    <Button size="small" variant="text">
                        text
                    </Button>
                    <Button size="small" variant="secondary" href="#">
                        link button
                    </Button>
                </Row>
                <Row>
                    <Input
                        type="url"
                        aria-label="Link"
                        placeholder="Paste a video link"
                    />
                    <Button type="submit">download</Button>
                </Row>
                <Row>
                    <Logo />
                    <Logo variant="icon" />
                </Row>
            </Stack>
        </Page>
    </StrictMode>,
);
