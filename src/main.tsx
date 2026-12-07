import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import {
    Button,
    ButtonLink,
    ButtonRow,
    Divider,
    Figure,
    Heading,
    Link,
    List,
    Nav,
    NotchCard,
    Paragraph,
    Prose,
    Quote,
    Segment,
} from "../lib/main";
import logoUrl from "./assets/logo-horizontal-purple.svg";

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
                <Prose>
                    <Heading level={2}>Rich Text Block</Heading>
                    <Paragraph>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua.
                    </Paragraph>
                    <Paragraph>
                        Excepteur sint occaecat cupidatat non proident, sunt in
                        culpa qui officia{" "}
                        <Link href="#">deserunt mollit anim</Link> id est
                        laborum, with a link to{" "}
                        <Link href="#">an internal page</Link>.{" "}
                        <strong>Emphasis uses weight 500.</strong>{" "}
                        <em>Italic text too.</em>
                    </Paragraph>

                    <Heading level={2}>A Subheading Inside the Content</Heading>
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
                            A caption sits under a figure in the small style.
                        </Figure.Caption>
                    </Figure>

                    <Paragraph size="small">
                        Small print, for dates, credits and other meta.
                    </Paragraph>

                    <ButtonRow>
                        <ButtonLink href="#" theme="purple">
                            Learn about classes
                        </ButtonLink>
                        <ButtonLink href="#" theme="purple" variant="secondary">
                            See the schedule
                        </ButtonLink>
                    </ButtonRow>
                </Prose>
            </Segment.Content>
        </Segment>

        <Segment theme="light">
            <Segment.Content>
                <Prose>
                    <Heading level={2}>Rich Text on Light</Heading>
                    <Paragraph>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua.
                    </Paragraph>
                    <Paragraph>
                        Excepteur sint occaecat cupidatat non proident, sunt in
                        culpa qui officia{" "}
                        <Link href="#">deserunt mollit anim</Link> id est
                        laborum, with a link to{" "}
                        <Link href="#">an internal page</Link>.{" "}
                        <strong>Emphasis uses weight 500.</strong>{" "}
                        <em>Italic text too.</em>
                    </Paragraph>

                    <Heading level={2}>A Subheading Inside the Content</Heading>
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
                            A caption sits under a figure in the small style.
                        </Figure.Caption>
                    </Figure>

                    <Paragraph size="small">
                        Small print, for dates, credits and other meta.
                    </Paragraph>

                    <ButtonRow>
                        <ButtonLink href="#" theme="purple">
                            Learn about classes
                        </ButtonLink>
                        <ButtonLink href="#" theme="purple" variant="secondary">
                            See the schedule
                        </ButtonLink>
                    </ButtonRow>
                </Prose>
            </Segment.Content>
        </Segment>

        <Segment theme="purple">
            <Segment.Content>
                <Prose>
                    <Heading level={2}>Rich Text on Purple</Heading>
                    <Paragraph>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua.
                    </Paragraph>
                    <Paragraph>
                        Excepteur sint occaecat cupidatat non proident, sunt in
                        culpa qui officia{" "}
                        <Link href="#">deserunt mollit anim</Link> id est
                        laborum, with a link to{" "}
                        <Link href="#">an internal page</Link>.{" "}
                        <strong>Emphasis uses weight 500.</strong>{" "}
                        <em>Italic text too.</em>
                    </Paragraph>

                    <Heading level={2}>A Subheading Inside the Content</Heading>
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
                            A caption sits under a figure in the small style.
                        </Figure.Caption>
                    </Figure>

                    <Paragraph size="small">
                        Small print, for dates, credits and other meta.
                    </Paragraph>

                    <ButtonRow>
                        <ButtonLink href="#" theme="white">
                            Learn about classes
                        </ButtonLink>
                        <ButtonLink href="#" theme="white" variant="secondary">
                            See the schedule
                        </ButtonLink>
                    </ButtonRow>
                </Prose>
            </Segment.Content>
        </Segment>

        <Segment theme="blue">
            <Segment.Content>
                <Prose>
                    <Heading level={2}>Rich Text on Blue</Heading>
                    <Paragraph>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua.
                    </Paragraph>
                    <Paragraph>
                        Excepteur sint occaecat cupidatat non proident, sunt in
                        culpa qui officia{" "}
                        <Link href="#">deserunt mollit anim</Link> id est
                        laborum, with a link to{" "}
                        <Link href="#">an internal page</Link>.{" "}
                        <strong>Emphasis uses weight 500.</strong>{" "}
                        <em>Italic text too.</em>
                    </Paragraph>

                    <Heading level={2}>A Subheading Inside the Content</Heading>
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
                            A caption sits under a figure in the small style.
                        </Figure.Caption>
                    </Figure>

                    <Paragraph size="small">
                        Small print, for dates, credits and other meta.
                    </Paragraph>

                    <ButtonRow>
                        <ButtonLink href="#" theme="white">
                            Learn about classes
                        </ButtonLink>
                        <ButtonLink href="#" theme="white" variant="secondary">
                            See the schedule
                        </ButtonLink>
                    </ButtonRow>
                </Prose>
            </Segment.Content>
        </Segment>

        <Segment theme="green">
            <Segment.Content>
                <Prose>
                    <Heading level={2}>Rich Text on Green</Heading>
                    <Paragraph>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt ut labore et dolore
                        magna aliqua.
                    </Paragraph>
                    <Paragraph>
                        Excepteur sint occaecat cupidatat non proident, sunt in
                        culpa qui officia{" "}
                        <Link href="#">deserunt mollit anim</Link> id est
                        laborum, with a link to{" "}
                        <Link href="#">an internal page</Link>.{" "}
                        <strong>Emphasis uses weight 500.</strong>{" "}
                        <em>Italic text too.</em>
                    </Paragraph>

                    <Heading level={2}>A Subheading Inside the Content</Heading>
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
                            A caption sits under a figure in the small style.
                        </Figure.Caption>
                    </Figure>

                    <Paragraph size="small">
                        Small print, for dates, credits and other meta.
                    </Paragraph>

                    <ButtonRow>
                        <ButtonLink href="#" theme="white">
                            Learn about classes
                        </ButtonLink>
                        <ButtonLink href="#" theme="white" variant="secondary">
                            See the schedule
                        </ButtonLink>
                    </ButtonRow>
                </Prose>
            </Segment.Content>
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
    </StrictMode>,
);
