import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import {
    Accordion,
    Button,
    ButtonLink,
    ButtonRow,
    Card,
    CardGrid,
    Center,
    Checkbox,
    Divider,
    Field,
    Fieldset,
    Figure,
    Form,
    Heading,
    Hero,
    Input,
    Link,
    List,
    Modal,
    Nav,
    NotchCard,
    NotchSplit,
    Paragraph,
    Prose,
    Quote,
    Radio,
    Segment,
    Select,
    Split,
    Stack,
    Stats,
    Textarea,
} from "../lib/main";
import logoUrl from "./assets/logo-horizontal-purple.svg";

function ModalDemo() {
    const [openModal, setOpenModal] = useState<string | null>(null);
    const close = () => setOpenModal(null);

    return (
        <Segment theme="white">
            <Segment.Content>
                <Prose>
                    <Heading>Modals and Busy Buttons</Heading>
                    <ButtonRow>
                        <Button aria-busy aria-disabled>
                            send message
                        </Button>
                        <Button variant="secondary" aria-busy aria-disabled>
                            send message
                        </Button>
                    </ButtonRow>
                    <ButtonRow>
                        <Button onClick={() => setOpenModal("success")}>
                            success
                        </Button>
                        <Button
                            variant="secondary"
                            onClick={() => setOpenModal("confirm")}
                        >
                            confirmation
                        </Button>
                    </ButtonRow>
                    {/* Inside Prose, as in rich text, to check its spacing doesn't move them */}
                    <Modal
                        open={openModal === "success"}
                        onClose={close}
                        heading="Thanks for Your Message"
                    >
                        <Paragraph>
                            We&apos;ll get back to you within two business days.
                        </Paragraph>
                        <ButtonRow>
                            <Button onClick={close}>ok</Button>
                        </ButtonRow>
                    </Modal>
                    <Modal
                        role="alertdialog"
                        open={openModal === "confirm"}
                        onClose={close}
                        heading="Cancel Your Class Signup?"
                    >
                        <Paragraph>
                            Your spot will go to the next person on the
                            waitlist.
                        </Paragraph>
                        <ButtonRow>
                            <Button onClick={close}>keep my spot</Button>
                            <Button variant="secondary" onClick={close}>
                                cancel signup
                            </Button>
                        </ButtonRow>
                    </Modal>
                </Prose>
            </Segment.Content>
        </Segment>
    );
}

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Nav>
            <Nav.Logo href="/">
                <img src={logoUrl} alt="KMVT 15 home" />
            </Nav.Logo>
            <Nav.Items>
                <Nav.Dropdown label="Classes & Camps">
                    <Nav.Item href="#classes">Classes</Nav.Item>
                    <Nav.Item href="#camps">Summer Camps</Nav.Item>
                </Nav.Dropdown>
                <Nav.Dropdown label="Get Involved" current>
                    <Nav.Item href="#volunteer" current>
                        Volunteer
                    </Nav.Item>
                    <Nav.Item href="#produce">Produce a Show</Nav.Item>
                    <Nav.Item href="#donate">Donate</Nav.Item>
                </Nav.Dropdown>
                <Nav.Item href="#schedule">Schedule</Nav.Item>
                <Nav.Item href="#about">About</Nav.Item>
                <Nav.Item>
                    <ButtonLink href="#watch">Watch</ButtonLink>
                </Nav.Item>
            </Nav.Items>
        </Nav>
        <Hero>
            <Hero.Slides label="KMVT 15 is Silicon Valley's local community media center">
                <img
                    src="https://cdn.sanity.io/images/wb1wnx2h/production/51905f98edc507a76c0604952b652a209810edbf-5961x3974.jpg?w=1600"
                    alt=""
                />
                <img
                    src="https://cdn.sanity.io/images/wb1wnx2h/production/f6639e395f5e4d693b029ac861019b2439d590b6-1600x1200.jpg"
                    alt=""
                />
                <img
                    src="https://cdn.sanity.io/images/wb1wnx2h/production/90e608de51bf79dccc3489c471ef8848fe0bcdfe-1600x1200.jpg"
                    alt=""
                />
            </Hero.Slides>
            <Hero.Content>
                <Heading level={1}>
                    KMVT 15 is Silicon Valley's local community media center.
                </Heading>
                <Paragraph>
                    We connect our community with the education, network, and
                    technology to tell local stories.
                </Paragraph>
                <ButtonRow>
                    <ButtonLink theme="white" href="#watch">
                        watch
                    </ButtonLink>
                    <ButtonLink
                        theme="white"
                        variant="secondary"
                        href="#donate"
                    >
                        donate
                    </ButtonLink>
                </ButtonRow>
            </Hero.Content>
        </Hero>
        <ModalDemo />

        <Segment theme="purple">
            <Segment.Content>
                <Prose align="center">
                    <Heading level={1} size="display">
                        community
                    </Heading>
                    <Paragraph>
                        A display heading, centered text and a centered button
                        row.
                    </Paragraph>
                    <ButtonRow>
                        <Button theme="white">Watch Live</Button>
                        <Button theme="white" variant="secondary">
                            Our Schedule
                        </Button>
                    </ButtonRow>
                </Prose>
            </Segment.Content>
        </Segment>

        <Segment theme="white">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading level={2}>Rich Text Block</Heading>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                        <Paragraph>
                            Excepteur sint occaecat cupidatat non proident, sunt
                            in culpa qui officia{" "}
                            <Link href="#">deserunt mollit anim</Link> id est
                            laborum, with a link to{" "}
                            <Link href="#">an internal page</Link>.{" "}
                            <strong>Emphasis uses weight 500.</strong>{" "}
                            <em>Italic text too.</em>
                        </Paragraph>

                        <Heading level={2}>
                            A Subheading Inside the Content
                        </Heading>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>

                        <Heading level={3}>A Smaller h3 Heading</Heading>
                        <List>
                            <List.Item>Lorem ipsum dolor sit amet</List.Item>
                            <List.Item>
                                Consectetur adipiscing elit
                                <List>
                                    <List.Item>A nested item</List.Item>
                                </List>
                            </List.Item>
                        </List>
                        <List ordered>
                            <List.Item>First numbered item</List.Item>
                            <List.Item>Second numbered item</List.Item>
                        </List>

                        <Quote>
                            Community media is how a city talks to itself.
                        </Quote>

                        <Divider />

                        <Figure>
                            <img
                                src="https://picsum.photos/seed/white/1200/675"
                                alt="A crew filming in the studio"
                            />
                            <Figure.Caption>
                                A caption sits under a figure in the small
                                style.
                            </Figure.Caption>
                        </Figure>

                        <Paragraph size="small">
                            Small print, for dates, credits and other meta.
                        </Paragraph>

                        <ButtonRow>
                            <ButtonLink href="#" theme="purple">
                                Learn about classes
                            </ButtonLink>
                            <ButtonLink
                                href="#"
                                theme="purple"
                                variant="secondary"
                            >
                                See the schedule
                            </ButtonLink>
                        </ButtonRow>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="light">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading level={2}>Rich Text on Light</Heading>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                        <Paragraph>
                            Excepteur sint occaecat cupidatat non proident, sunt
                            in culpa qui officia{" "}
                            <Link href="#">deserunt mollit anim</Link> id est
                            laborum, with a link to{" "}
                            <Link href="#">an internal page</Link>.{" "}
                            <strong>Emphasis uses weight 500.</strong>{" "}
                            <em>Italic text too.</em>
                        </Paragraph>

                        <Heading level={2}>
                            A Subheading Inside the Content
                        </Heading>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>

                        <Heading level={3}>A Smaller h3 Heading</Heading>
                        <List>
                            <List.Item>Lorem ipsum dolor sit amet</List.Item>
                            <List.Item>
                                Consectetur adipiscing elit
                                <List>
                                    <List.Item>A nested item</List.Item>
                                </List>
                            </List.Item>
                        </List>
                        <List ordered>
                            <List.Item>First numbered item</List.Item>
                            <List.Item>Second numbered item</List.Item>
                        </List>

                        <Quote>
                            Community media is how a city talks to itself.
                        </Quote>

                        <Divider />

                        <Figure>
                            <img
                                src="https://picsum.photos/seed/light/1200/675"
                                alt="A crew filming in the studio"
                            />
                            <Figure.Caption>
                                A caption sits under a figure in the small
                                style.
                            </Figure.Caption>
                        </Figure>

                        <Paragraph size="small">
                            Small print, for dates, credits and other meta.
                        </Paragraph>

                        <ButtonRow>
                            <ButtonLink href="#" theme="purple">
                                Learn about classes
                            </ButtonLink>
                            <ButtonLink
                                href="#"
                                theme="purple"
                                variant="secondary"
                            >
                                See the schedule
                            </ButtonLink>
                        </ButtonRow>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="purple">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading level={2}>Rich Text on Purple</Heading>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                        <Paragraph>
                            Excepteur sint occaecat cupidatat non proident, sunt
                            in culpa qui officia{" "}
                            <Link href="#">deserunt mollit anim</Link> id est
                            laborum, with a link to{" "}
                            <Link href="#">an internal page</Link>.{" "}
                            <strong>Emphasis uses weight 500.</strong>{" "}
                            <em>Italic text too.</em>
                        </Paragraph>

                        <Heading level={2}>
                            A Subheading Inside the Content
                        </Heading>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>

                        <Heading level={3}>A Smaller h3 Heading</Heading>
                        <List>
                            <List.Item>Lorem ipsum dolor sit amet</List.Item>
                            <List.Item>
                                Consectetur adipiscing elit
                                <List>
                                    <List.Item>A nested item</List.Item>
                                </List>
                            </List.Item>
                        </List>
                        <List ordered>
                            <List.Item>First numbered item</List.Item>
                            <List.Item>Second numbered item</List.Item>
                        </List>

                        <Quote>
                            Community media is how a city talks to itself.
                        </Quote>

                        <Divider />

                        <Figure>
                            <img
                                src="https://picsum.photos/seed/purple/1200/675"
                                alt="A crew filming in the studio"
                            />
                            <Figure.Caption>
                                A caption sits under a figure in the small
                                style.
                            </Figure.Caption>
                        </Figure>

                        <Paragraph size="small">
                            Small print, for dates, credits and other meta.
                        </Paragraph>

                        <ButtonRow>
                            <ButtonLink href="#" theme="white">
                                Learn about classes
                            </ButtonLink>
                            <ButtonLink
                                href="#"
                                theme="white"
                                variant="secondary"
                            >
                                See the schedule
                            </ButtonLink>
                        </ButtonRow>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="blue">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading level={2}>Rich Text on Blue</Heading>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                        <Paragraph>
                            Excepteur sint occaecat cupidatat non proident, sunt
                            in culpa qui officia{" "}
                            <Link href="#">deserunt mollit anim</Link> id est
                            laborum, with a link to{" "}
                            <Link href="#">an internal page</Link>.{" "}
                            <strong>Emphasis uses weight 500.</strong>{" "}
                            <em>Italic text too.</em>
                        </Paragraph>

                        <Heading level={2}>
                            A Subheading Inside the Content
                        </Heading>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>

                        <Heading level={3}>A Smaller h3 Heading</Heading>
                        <List>
                            <List.Item>Lorem ipsum dolor sit amet</List.Item>
                            <List.Item>
                                Consectetur adipiscing elit
                                <List>
                                    <List.Item>A nested item</List.Item>
                                </List>
                            </List.Item>
                        </List>
                        <List ordered>
                            <List.Item>First numbered item</List.Item>
                            <List.Item>Second numbered item</List.Item>
                        </List>

                        <Quote>
                            Community media is how a city talks to itself.
                        </Quote>

                        <Divider />

                        <Figure>
                            <img
                                src="https://picsum.photos/seed/blue/1200/675"
                                alt="A crew filming in the studio"
                            />
                            <Figure.Caption>
                                A caption sits under a figure in the small
                                style.
                            </Figure.Caption>
                        </Figure>

                        <Paragraph size="small">
                            Small print, for dates, credits and other meta.
                        </Paragraph>

                        <ButtonRow>
                            <ButtonLink href="#" theme="white">
                                Learn about classes
                            </ButtonLink>
                            <ButtonLink
                                href="#"
                                theme="white"
                                variant="secondary"
                            >
                                See the schedule
                            </ButtonLink>
                        </ButtonRow>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="green">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading level={2}>Rich Text on Green</Heading>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit. Sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                        <Paragraph>
                            Excepteur sint occaecat cupidatat non proident, sunt
                            in culpa qui officia{" "}
                            <Link href="#">deserunt mollit anim</Link> id est
                            laborum, with a link to{" "}
                            <Link href="#">an internal page</Link>.{" "}
                            <strong>Emphasis uses weight 500.</strong>{" "}
                            <em>Italic text too.</em>
                        </Paragraph>

                        <Heading level={2}>
                            A Subheading Inside the Content
                        </Heading>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>

                        <Heading level={3}>A Smaller h3 Heading</Heading>
                        <List>
                            <List.Item>Lorem ipsum dolor sit amet</List.Item>
                            <List.Item>
                                Consectetur adipiscing elit
                                <List>
                                    <List.Item>A nested item</List.Item>
                                </List>
                            </List.Item>
                        </List>
                        <List ordered>
                            <List.Item>First numbered item</List.Item>
                            <List.Item>Second numbered item</List.Item>
                        </List>

                        <Quote>
                            Community media is how a city talks to itself.
                        </Quote>

                        <Divider />

                        <Figure>
                            <img
                                src="https://picsum.photos/seed/green/1200/675"
                                alt="A crew filming in the studio"
                            />
                            <Figure.Caption>
                                A caption sits under a figure in the small
                                style.
                            </Figure.Caption>
                        </Figure>

                        <Paragraph size="small">
                            Small print, for dates, credits and other meta.
                        </Paragraph>

                        <ButtonRow>
                            <ButtonLink href="#" theme="white">
                                Learn about classes
                            </ButtonLink>
                            <ButtonLink
                                href="#"
                                theme="white"
                                variant="secondary"
                            >
                                See the schedule
                            </ButtonLink>
                        </ButtonRow>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="white">
            <Segment.Content>
                <Split align="center">
                    <Prose>
                        <Heading level={2}>Text and Image</Heading>
                        <Paragraph>
                            Classes run every week in the studio and the field.
                            Members can borrow cameras, lights and audio kits.
                        </Paragraph>
                        <ButtonRow>
                            <ButtonLink href="#classes">See Classes</ButtonLink>
                        </ButtonRow>
                    </Prose>
                    <Figure>
                        <img
                            src="https://picsum.photos/seed/classes/900/600"
                            alt="Students at the video switcher"
                        />
                    </Figure>
                </Split>
            </Segment.Content>
        </Segment>

        <Segment theme="light">
            <Segment.Content>
                <Split align="center" reverse>
                    <Prose>
                        <Heading level={2}>Image on the Left</Heading>
                        <Paragraph>
                            The image shows first on wide screens, but screen
                            readers still reach the text first.
                        </Paragraph>
                    </Prose>
                    <Figure>
                        <img
                            src="https://picsum.photos/seed/crew/900/600"
                            alt="A field crew setting up a tripod"
                        />
                    </Figure>
                </Split>
            </Segment.Content>
        </Segment>

        <Segment theme="blue">
            <Segment.Content>
                <Split ratio="3:2">
                    <Prose>
                        <Heading level={2}>Side Cards</Heading>
                        <Paragraph>
                            Text in the wider column, with a stack of cards
                            beside it.
                        </Paragraph>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>
                    </Prose>
                    <CardGrid columns={1}>
                        <Card color="white">
                            <Card.Body>
                                <Card.Title href="#membership">
                                    Membership
                                </Card.Title>
                                <Paragraph>
                                    Join to use the studio and gear.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                        <Card color="white">
                            <Card.Body>
                                <Card.Title href="#donate">Donate</Card.Title>
                                <Paragraph>
                                    Keep community media on the air.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                    </CardGrid>
                </Split>
            </Segment.Content>
        </Segment>

        <Segment theme="white">
            <Segment.Content>
                <Stack>
                    <Prose>
                        <Heading level={2}>Card Grid</Heading>
                        <Paragraph>
                            Four cards make one row of four. Each title links
                            the whole card, and a link in the text still works
                            on its own.
                        </Paragraph>
                    </Prose>
                    <CardGrid>
                        <Card>
                            <Card.Image>
                                <img
                                    src="https://picsum.photos/seed/production/800/450"
                                    alt=""
                                />
                            </Card.Image>
                            <Card.Body>
                                <Card.Title href="#studio">
                                    Studio Production
                                </Card.Title>
                                <Paragraph>
                                    Read the{" "}
                                    <Link href="#courses">course list</Link>.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                        <Card>
                            <Card.Image>
                                <img
                                    src="https://picsum.photos/seed/field/800/450"
                                    alt=""
                                />
                            </Card.Image>
                            <Card.Body>
                                <Card.Title href="#field">
                                    Field Crews
                                </Card.Title>
                                <Paragraph>
                                    Duis aute irure dolor in reprehenderit in
                                    voluptate.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                        <Card>
                            <Card.Image>
                                <img
                                    src="https://picsum.photos/seed/editing/800/450"
                                    alt=""
                                />
                            </Card.Image>
                            <Card.Body>
                                <Card.Title href="#editing">
                                    Editing Bay
                                </Card.Title>
                                <Paragraph>
                                    Duis aute irure dolor in reprehenderit in
                                    voluptate.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                        <Card>
                            <Card.Image>
                                <img
                                    src="https://picsum.photos/seed/events/800/450"
                                    alt=""
                                />
                            </Card.Image>
                            <Card.Body>
                                <Card.Title href="#events">
                                    Live Events
                                </Card.Title>
                                <Paragraph>
                                    Duis aute irure dolor in reprehenderit in
                                    voluptate.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                    </CardGrid>
                </Stack>
            </Segment.Content>
        </Segment>

        <Segment theme="green">
            <Segment.Content>
                <Stack>
                    <Prose>
                        <Heading level={2}>Three Cards on Green</Heading>
                        <Paragraph>
                            White cards on a colored section, with 4:3 images.
                        </Paragraph>
                    </Prose>
                    <CardGrid>
                        <Card color="white">
                            <Card.Image ratio="4:3">
                                <img
                                    src="https://picsum.photos/seed/camera/800/600"
                                    alt=""
                                />
                            </Card.Image>
                            <Card.Body>
                                <Card.Title href="#camera">
                                    Camera Basics
                                </Card.Title>
                                <Paragraph>
                                    Framing, focus and exposure in one evening.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                        <Card color="white">
                            <Card.Image ratio="4:3">
                                <img
                                    src="https://picsum.photos/seed/audio/800/600"
                                    alt=""
                                />
                            </Card.Image>
                            <Card.Body>
                                <Card.Title href="#audio">
                                    Audio for Video
                                </Card.Title>
                                <Paragraph>
                                    Mics, levels and clean dialogue on location.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                        <Card color="white">
                            <Card.Image ratio="4:3">
                                <img
                                    src="https://picsum.photos/seed/lights/800/600"
                                    alt=""
                                />
                            </Card.Image>
                            <Card.Body>
                                <Card.Title href="#lighting">
                                    Lighting
                                </Card.Title>
                                <Paragraph>
                                    Three-point lighting and the green screen.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                    </CardGrid>
                </Stack>
            </Segment.Content>
        </Segment>

        <Segment theme="light">
            <Segment.Content>
                <Stack>
                    <Prose>
                        <Heading level={2}>Text-Only Cards</Heading>
                    </Prose>
                    <CardGrid>
                        <Card color="white">
                            <Card.Body>
                                <Card.Title>Weekday Hours</Card.Title>
                                <Paragraph>
                                    Monday to Friday, 10am to 6pm.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                        <Card color="white">
                            <Card.Body>
                                <Card.Title>Weekend Hours</Card.Title>
                                <Paragraph>
                                    Saturday by appointment. Closed Sunday.
                                </Paragraph>
                            </Card.Body>
                        </Card>
                    </CardGrid>
                </Stack>
            </Segment.Content>
        </Segment>

        <Segment theme="white">
            <Segment.Content>
                <Stack>
                    <Prose>
                        <Heading level={2}>Stats</Heading>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>
                    </Prose>
                    <Stats>
                        <Stats.Item>
                            <Stats.Label>
                                Year we started broadcasting
                            </Stats.Label>
                            <Stats.Value>1984</Stats.Value>
                        </Stats.Item>
                        <Stats.Item>
                            <Stats.Label>Residents reached</Stats.Label>
                            <Stats.Value>770,000+</Stats.Value>
                        </Stats.Item>
                        <Stats.Item>
                            <Stats.Label>
                                Hours of local programming
                            </Stats.Label>
                            <Stats.Value>12,500</Stats.Value>
                        </Stats.Item>
                    </Stats>
                </Stack>
            </Segment.Content>
        </Segment>

        <Segment theme="blue">
            <Segment.Content>
                <Stack>
                    <Prose>
                        <Heading level={2}>Five Stats on Blue</Heading>
                    </Prose>
                    <Stats>
                        <Stats.Item>
                            <Stats.Label>
                                Year we started broadcasting
                            </Stats.Label>
                            <Stats.Value>1984</Stats.Value>
                        </Stats.Item>
                        <Stats.Item>
                            <Stats.Label>Residents reached</Stats.Label>
                            <Stats.Value>770,000+</Stats.Value>
                        </Stats.Item>
                        <Stats.Item>
                            <Stats.Label>
                                Hours of local programming
                            </Stats.Label>
                            <Stats.Value>12,500</Stats.Value>
                        </Stats.Item>
                        <Stats.Item>
                            <Stats.Label>Volunteers trained</Stats.Label>
                            <Stats.Value>2,300</Stats.Value>
                        </Stats.Item>
                        <Stats.Item>
                            <Stats.Label>Of shows made by members</Stats.Label>
                            <Stats.Value>94%</Stats.Value>
                        </Stats.Item>
                    </Stats>
                </Stack>
            </Segment.Content>
        </Segment>

        <Segment theme="white">
            <Segment.Content>
                <Split ratio="1:2">
                    <Prose>
                        <Heading level={2}>Frequently Asked Questions</Heading>
                        <Paragraph>
                            Duis aute irure dolor in reprehenderit in voluptate
                            velit esse cillum dolore eu fugiat nulla pariatur.
                        </Paragraph>
                    </Prose>
                    <Accordion>
                        <Accordion.Item>
                            <Accordion.Title>
                                Lorem ipsum dolor sit amet?
                            </Accordion.Title>
                            <Accordion.Content>
                                <Prose>
                                    <Paragraph>
                                        Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elit. Sed do eiusmod tempor
                                        incididunt ut labore.
                                    </Paragraph>
                                </Prose>
                            </Accordion.Content>
                        </Accordion.Item>
                        <Accordion.Item>
                            <Accordion.Title>
                                Consectetur adipiscing elit sed do eiusmod
                                tempor?
                            </Accordion.Title>
                            <Accordion.Content>
                                <Prose>
                                    <Paragraph>
                                        Duis aute irure dolor in reprehenderit.
                                    </Paragraph>
                                    <List>
                                        <List.Item>Ut enim ad minim</List.Item>
                                        <List.Item>
                                            Quis nostrud exercitation
                                        </List.Item>
                                    </List>
                                </Prose>
                            </Accordion.Content>
                        </Accordion.Item>
                        <Accordion.Item>
                            <Accordion.Title>
                                Ut labore et dolore magna aliqua?
                            </Accordion.Title>
                            <Accordion.Content>
                                <Prose>
                                    <Paragraph>
                                        Excepteur sint occaecat, with a{" "}
                                        <Link href="#about">link</Link>.
                                    </Paragraph>
                                </Prose>
                            </Accordion.Content>
                        </Accordion.Item>
                    </Accordion>
                </Split>
            </Segment.Content>
        </Segment>

        <Segment theme="green">
            <Segment.Content>
                <Center>
                    <Accordion>
                        <Accordion.Item open>
                            <Accordion.Title>
                                Lorem ipsum dolor sit amet?
                            </Accordion.Title>
                            <Accordion.Content>
                                <Prose>
                                    <Paragraph>
                                        Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elit. Sed do eiusmod tempor
                                        incididunt ut labore.
                                    </Paragraph>
                                </Prose>
                            </Accordion.Content>
                        </Accordion.Item>
                        <Accordion.Item>
                            <Accordion.Title>
                                Ut labore et dolore magna aliqua?
                            </Accordion.Title>
                            <Accordion.Content>
                                <Prose>
                                    <Paragraph>
                                        Lorem ipsum dolor sit amet, consectetur
                                        adipiscing elit. Sed do eiusmod tempor
                                        incididunt ut labore.
                                    </Paragraph>
                                </Prose>
                            </Accordion.Content>
                        </Accordion.Item>
                    </Accordion>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="white">
            <NotchSplit>
                <NotchSplit.Contents>
                    <Heading level={2}>Notch Split</Heading>
                    <Prose>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                    </Prose>
                    <ButtonRow>
                        <ButtonLink theme="purple" href="#contact">
                            Get in Touch
                        </ButtonLink>
                    </ButtonRow>
                </NotchSplit.Contents>
                <NotchSplit.Image>
                    <img
                        src="https://picsum.photos/seed/set/1000/1150"
                        alt=""
                    />
                </NotchSplit.Image>
            </NotchSplit>
        </Segment>

        <Segment theme="purple">
            <NotchSplit>
                <NotchSplit.Contents>
                    <Heading level={2}>Notch Split on Purple</Heading>
                    <Prose>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                    </Prose>
                    <ButtonRow>
                        <ButtonLink theme="white" href="#contact">
                            Get in Touch
                        </ButtonLink>
                    </ButtonRow>
                </NotchSplit.Contents>
                <NotchSplit.Image position="left">
                    <img
                        src="https://picsum.photos/seed/volunteers/1000/1150"
                        alt=""
                    />
                </NotchSplit.Image>
            </NotchSplit>
        </Segment>

        <Segment theme="green">
            <NotchSplit>
                <NotchSplit.Contents>
                    <Heading level={2}>Flipped Notch on Green</Heading>
                    <Prose>
                        <Paragraph>
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                            elit, sed do eiusmod tempor incididunt ut labore et
                            dolore magna aliqua.
                        </Paragraph>
                    </Prose>
                </NotchSplit.Contents>
                <NotchSplit.Image flip>
                    <img
                        src="https://picsum.photos/seed/tower/1000/1150"
                        alt=""
                    />
                </NotchSplit.Image>
            </NotchSplit>
        </Segment>

        <Segment theme="white">
            <Segment.Content>
                <NotchCard>
                    <NotchCard.Image tint="blue">
                        <img
                            src="https://picsum.photos/seed/kmvt/900/700"
                            alt="Volunteers running a studio camera"
                        />
                    </NotchCard.Image>
                    <NotchCard.Contents>
                        <Heading level={2}>Join the Crew</Heading>
                        <Paragraph>
                            Help run live shows every week. No experience
                            needed: we train every volunteer.
                        </Paragraph>
                        <ButtonRow>
                            <Button theme="white">Get Involved</Button>
                        </ButtonRow>
                    </NotchCard.Contents>
                </NotchCard>
            </Segment.Content>
        </Segment>

        <Segment theme="purple">
            <Segment.Content>
                <NotchCard theme="white">
                    <NotchCard.Image flip>
                        <img
                            src="https://picsum.photos/seed/studio/900/700"
                            alt="A producer at the editing desk"
                        />
                    </NotchCard.Image>
                    <NotchCard.Contents>
                        <Heading level={2}>Make Your Own Show</Heading>
                        <Paragraph>
                            Anyone in our service area can produce for KMVT 15.
                        </Paragraph>
                    </NotchCard.Contents>
                </NotchCard>
            </Segment.Content>
        </Segment>
        <Segment theme="white">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading>Send Us a Message</Heading>
                        <Paragraph>
                            Want KMVT to teach a class at your school? Have a
                            community event you&apos;d like to broadcast on TV?
                        </Paragraph>
                        <Form onSubmit={(event) => event.preventDefault()}>
                            <Field>
                                <Field.Label required>Name</Field.Label>
                                <Input
                                    name="name"
                                    autoComplete="name"
                                    required
                                />
                            </Field>
                            <Field>
                                <Field.Label required>Email</Field.Label>
                                <Input
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    required
                                />
                            </Field>
                            <Field>
                                <Field.Label>Phone Number</Field.Label>
                                <Input
                                    type="tel"
                                    name="phone"
                                    autoComplete="tel"
                                />
                            </Field>
                            <Field>
                                <Field.Label>Subject</Field.Label>
                                <Select name="subject" defaultValue="">
                                    <option value="">Choose one</option>
                                    <option>Classes</option>
                                    <option>Broadcasting an event</option>
                                </Select>
                            </Field>
                            <Field>
                                <Field.Label required>Message</Field.Label>
                                <Textarea name="message" required />
                            </Field>
                            <Button type="submit">Send Message</Button>
                        </Form>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="light">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading>Every Control</Heading>
                        <Form onSubmit={(event) => event.preventDefault()}>
                            {[
                                "text",
                                "password",
                                "search",
                                "url",
                                "number",
                                "date",
                                "time",
                                "datetime-local",
                                "month",
                                "week",
                            ].map((type) => (
                                <Field key={type}>
                                    <Field.Label>{type}</Field.Label>
                                    <Input type={type} placeholder={type} />
                                </Field>
                            ))}
                            <Field>
                                <Field.Label>Range</Field.Label>
                                <Input type="range" />
                            </Field>
                            <Field>
                                <Field.Label>Color</Field.Label>
                                <Input type="color" defaultValue="#7a257a" />
                            </Field>
                            <Field>
                                <Field.Label>File</Field.Label>
                                <Input type="file" />
                            </Field>
                            <Field>
                                <Field.Label>Disabled</Field.Label>
                                <Input
                                    disabled
                                    defaultValue="Can't change this"
                                />
                            </Field>
                            <Field>
                                <Field.Label>Multiple Select</Field.Label>
                                <Select multiple>
                                    <option>Studio</option>
                                    <option>Field</option>
                                    <option>Editing</option>
                                </Select>
                            </Field>
                            <Fieldset>
                                <Fieldset.Legend>Interests</Fieldset.Legend>
                                <Checkbox
                                    name="interests"
                                    value="studio"
                                    defaultChecked
                                >
                                    Studio production
                                </Checkbox>
                                <Checkbox name="interests" value="field">
                                    Field production, including live events and
                                    city council meetings around Mountain View
                                </Checkbox>
                                <Checkbox disabled>Disabled</Checkbox>
                            </Fieldset>
                            <Fieldset>
                                <Fieldset.Legend required>
                                    Preferred Contact
                                </Fieldset.Legend>
                                <Radio
                                    name="contact"
                                    value="email"
                                    required
                                    defaultChecked
                                >
                                    Email
                                </Radio>
                                <Radio name="contact" value="phone">
                                    Phone
                                </Radio>
                            </Fieldset>
                            <ButtonRow>
                                <Button type="submit">Submit</Button>
                                <Button type="reset" variant="secondary">
                                    Reset
                                </Button>
                            </ButtonRow>
                        </Form>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>

        <Segment theme="purple">
            <Segment.Content>
                <Center>
                    <Prose>
                        <Heading>Form on Purple</Heading>
                        <Form onSubmit={(event) => event.preventDefault()}>
                            <Field>
                                <Field.Label required>Email</Field.Label>
                                <Input
                                    type="email"
                                    placeholder="you@example.com"
                                    required
                                />
                            </Field>
                            <Field>
                                <Field.Label>Upload</Field.Label>
                                <Input type="file" />
                            </Field>
                            <Field>
                                <Field.Label>Volume</Field.Label>
                                <Input type="range" />
                            </Field>
                            <Checkbox defaultChecked>
                                Send me the newsletter
                            </Checkbox>
                            <Button type="submit" theme="white">
                                Sign Up
                            </Button>
                        </Form>
                    </Prose>
                </Center>
            </Segment.Content>
        </Segment>
    </StrictMode>,
);
