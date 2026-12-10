import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import {
    Badge,
    Button,
    Checkbox,
    Choices,
    Field,
    FileInput,
    Fieldset,
    Header,
    Icon,
    icons,
    Input,
    InputGroup,
    Item,
    Link,
    Logo,
    Notice,
    Page,
    Progress,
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
                <Item tone="danger">
                    <Item.Title level={2}>
                        Sunnyvale City Council <Badge tone="danger">Late</Badge>
                    </Item.Title>
                    <Item.Meta>
                        Regular Meeting · Alex Kim, Sam Patel · call time 6:30
                        PM
                    </Item.Meta>
                    <Item.Actions>
                        <Button size="small" variant="secondary">
                            details
                        </Button>
                    </Item.Actions>
                </Item>
                <Item tone="success">
                    <Item.Title level={2}>
                        Mountain View City Council{" "}
                        <Badge tone="success">Staffed</Badge>
                    </Item.Title>
                    <Item.Meta>
                        Jordan Lee · <Icon icon={icons.Clock} /> since 5:58 PM
                    </Item.Meta>
                    <Item.Actions>
                        <Button size="small" variant="secondary">
                            check out
                        </Button>
                    </Item.Actions>
                </Item>
                <Item>
                    <Item.Title level={2}>
                        KMVT 15 Council Meeting, October 27 (full recording)
                    </Item.Title>
                    <Item.Meta>1080p · 42% · 3.1 MB/s · 2m 05s left</Item.Meta>
                    <Item.Actions>
                        <Button size="small" variant="text">
                            cancel
                        </Button>
                    </Item.Actions>
                    <Progress
                        value={42}
                        max={100}
                        aria-label="Download progress"
                    />
                </Item>
                <Item>
                    <Item.Title level={2}>
                        youtube.com/watch?v=abc123
                    </Item.Title>
                    <Item.Meta>Audio (MP3) · Looking up the video…</Item.Meta>
                    <Item.Actions>
                        <Button size="small" variant="text">
                            cancel
                        </Button>
                    </Item.Actions>
                    <Progress aria-label="Download progress" />
                </Item>
                <form>
                    <Item>
                        <Field>
                            <Field.Label>Redirect URL</Field.Label>
                            <InputGroup>
                                <InputGroup.Text>kmvt15.org</InputGroup.Text>
                                <Input defaultValue="/live" />
                            </InputGroup>
                        </Field>
                        <Field>
                            <Field.Label>Sends visitors to</Field.Label>
                            <Input
                                type="url"
                                defaultValue="https://youtube.com/@KMVT15/streams"
                            />
                        </Field>
                        <Item.Actions>
                            <Button size="small" type="submit">
                                save
                            </Button>
                            <Button size="small" variant="text">
                                delete
                            </Button>
                        </Item.Actions>
                    </Item>
                </form>
                <Row>
                    <Badge>Unassigned</Badge>
                    <Badge tone="info">Edited</Badge>
                    <Badge tone="success">Checked in</Badge>
                    <Badge tone="warning">New</Badge>
                    <Badge tone="danger">Cancelled</Badge>
                </Row>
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
                <Row>
                    <Input
                        value="https://checkin.kmvt.net/c/9f2a"
                        readOnly
                        aria-label="Check-in URL"
                    />
                    <Button variant="secondary">copy</Button>
                    <Button variant="secondary" href="#">
                        open
                    </Button>
                </Row>
                <Field>
                    <Field.Label required>Schedule</Field.Label>
                    <FileInput name="schedule" accept=".csv" />
                    <Field.Hint>
                        A CSV exported from the operations calendar.
                    </Field.Hint>
                </Field>
                <Field>
                    <Field.Label>Recordings</Field.Label>
                    <FileInput
                        variant="drop"
                        name="recordings"
                        accept="video/*"
                        multiple
                    />
                </Field>
            </Stack>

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
                    <Button>
                        <Icon icon={icons.Plus} />
                        add operator
                    </Button>
                    <Button variant="secondary" href="#" download>
                        <Icon icon={icons.Download} />
                        save file
                    </Button>
                    <Button variant="secondary" aria-label="Previous week">
                        <Icon icon={icons.ChevronLeft} />
                    </Button>
                    <Button variant="secondary">today</Button>
                    <Button variant="secondary" aria-label="Next week">
                        <Icon icon={icons.ChevronRight} />
                    </Button>
                    <Button variant="text">
                        open
                        <Icon icon={icons.ExternalLink} />
                    </Button>
                </Row>
                <Row>
                    <Button size="small">
                        <Icon icon={icons.Plus} />
                        add
                    </Button>
                    <Button size="small" variant="secondary" aria-label="Copy">
                        <Icon icon={icons.Copy} />
                    </Button>
                    <Button size="small" variant="danger">
                        <Icon icon={icons.Trash2} />
                        delete
                    </Button>
                    <Button size="small" variant="text">
                        open
                        <Icon icon={icons.ExternalLink} />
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
