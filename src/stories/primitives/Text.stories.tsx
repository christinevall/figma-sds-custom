import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import {
  Text,
  TextCode,
  TextContentHeading,
  TextContentTitle,
  TextEmphasis,
  TextHeading,
  TextInput,
  TextLink,
  TextLinkList,
  TextList,
  TextListItem,
  TextPrice,
  TextSmall,
  TextSmallStrong,
  TextStrong,
  TextSubheading,
  TextSubtitle,
  TextTitleHero,
  TextTitlePage,
} from "primitives";

/**
 * Text is the body copy of a page and the base of the whole type scale. `Text` is a paragraph in
 * the base size; the other exports are the named styles: titles and headings for structure,
 * Strong, Emphasis, Small and Code for inline changes, Link for inline navigation, List, Price,
 * Content Heading and Content Title for common groupings. Pick the style by its role, not by its
 * size. For a button label use Button; for a form label use the field component.
 */
const meta: Meta<typeof Text> = {
  component: Text,
  title: "SDS Primitives/Text",
  parameters: { layout: "padded" },
  subcomponents: {
    TextSmall,
    TextSmallStrong,
    TextStrong,
    TextEmphasis,
    TextLink,
    TextCode,
    TextInput,
    TextTitleHero,
    TextTitlePage,
    TextSubtitle,
    TextHeading,
    TextSubheading,
    TextPrice,
    TextList,
    TextListItem,
    TextLinkList,
    TextContentHeading,
    TextContentTitle,
  },
  args: {
    children:
      "Orbit Analytics tracks every order from checkout to delivery. Invite your team and share one dashboard.",
    lineHeight: "body",
    elementType: "p",
  },
  argTypes: {
    children: { control: "text" },
    lineHeight: { control: "select", options: ["body", "single"] },
    lineClamp: { control: "number" },
    elementType: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof Text>;

/** Every prop as a control. Start here to try `lineHeight` and `lineClamp`. */
export const Playground: Story = {};

/** The five title and heading styles, largest first. Use one Title Hero or Title Page per screen, then Headings for sections. */
export const TypeScale: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <TextTitleHero>Title Hero</TextTitleHero>
      <TextTitlePage>Title Page</TextTitlePage>
      <TextSubtitle>Subtitle</TextSubtitle>
      <TextHeading>Heading</TextHeading>
      <TextSubheading>Subheading</TextSubheading>
    </Flex>
  ),
};

/** The body styles: base, Strong, Emphasis, Small, Small Strong, Code and Link. All share the base size except Small. */
export const BodyStyles: Story = {
  render: () => (
    <Flex direction="column" gap="300">
      <Text>Text: body copy in the base size.</Text>
      <TextStrong>Text Strong: bold body copy.</TextStrong>
      <TextEmphasis>Text Emphasis: italic body copy.</TextEmphasis>
      <TextSmall>Text Small: captions and helper text.</TextSmall>
      <TextSmallStrong>Text Small Strong: bold captions.</TextSmallStrong>
      <TextCode>Text Code: monospaced, for values and keys.</TextCode>
      <TextLink href="https://example.com/docs">Text Link: inline navigation.</TextLink>
    </Flex>
  ),
};

/** Inline styles inside one paragraph. `TextStrong`, `TextLink` and `TextCode` sit in the flow of a `Text` and keep its size. */
export const Inline: Story = {
  render: () => (
    <Text>
      This feature is part of the <TextStrong>Team plan</TextStrong>. To
      upgrade, open your{" "}
      <TextLink href="https://example.com/billing">billing settings</TextLink>.
      Your workspace key is <TextCode>ws_4821</TextCode>.
    </Text>
  ),
};

/** `lineHeight="body"` (default) for reading; `single` sets line-height to 1 for tight places like a stat or a badge. Side by side on the same paragraph. */
export const LineHeight: Story = {
  render: () => (
    <Flex gap="800">
      <div style={{ width: 320 }}>
        <Text lineHeight="body">
          Body line height. Orbit Analytics tracks every order from checkout to
          delivery. Invite your team and share one dashboard.
        </Text>
      </div>
      <div style={{ width: 320 }}>
        <Text lineHeight="single">
          Single line height. Orbit Analytics tracks every order from checkout
          to delivery. Invite your team and share one dashboard.
        </Text>
      </div>
    </Flex>
  ),
};

/** `lineClamp` cuts the text after that many lines and ends with an ellipsis. For previews in cards and table cells. */
export const LineClamp: Story = {
  render: () => (
    <div style={{ width: 320 }}>
      <Text lineClamp={2}>
        Orbit Analytics tracks every order from checkout to delivery. Invite
        your team, share one dashboard, and set alerts for late shipments so
        nobody has to check by hand.
      </Text>
    </div>
  ),
};

/** `TextList` with `TextListItem` children: default spacing, `density="tight"`, an optional `title`. `TextLinkList` is the same list without bullets, for links. */
export const Lists: Story = {
  render: () => (
    <Flex gap="800" wrap>
      <TextList>
        <TextListItem>Unlimited projects</TextListItem>
        <TextListItem>Up to 10 team members</TextListItem>
        <TextListItem>Weekly reports</TextListItem>
      </TextList>
      <TextList density="tight">
        <TextListItem>Unlimited projects</TextListItem>
        <TextListItem>Up to 10 team members</TextListItem>
        <TextListItem>Weekly reports</TextListItem>
      </TextList>
      <TextList title={<TextStrong>Included in the Team plan</TextStrong>}>
        <TextListItem>Unlimited projects</TextListItem>
        <TextListItem>Up to 10 team members</TextListItem>
        <TextListItem>Weekly reports</TextListItem>
      </TextList>
      <TextLinkList title={<TextStrong>Resources</TextStrong>}>
        <TextListItem>
          <TextLink href="https://example.com/docs">Documentation</TextLink>
        </TextListItem>
        <TextListItem>
          <TextLink href="https://example.com/changelog">What's new</TextLink>
        </TextListItem>
        <TextListItem>
          <TextLink href="https://example.com/support">Support</TextLink>
        </TextListItem>
      </TextLinkList>
    </Flex>
  ),
};

/** `TextPrice` sets the currency as a small superscript. `size="large"` (default) for a pricing page, `small` for a card; `label` adds the period. */
export const Price: Story = {
  render: () => (
    <Flex gap="800" alignSecondary="end">
      <TextPrice currency="$" price="29" label="/ month" />
      <TextPrice currency="$" price="29" label="/ month" size="small" />
      <TextPrice currency="€" price="290" label="/ year" size="small" />
    </Flex>
  ),
};

/** `TextContentHeading` pairs a `heading` with an optional `subheading`, `align` start or center. For the top of a section. */
export const ContentHeading: Story = {
  render: () => (
    <Flex direction="column" gap="800">
      <TextContentHeading
        heading="Team members"
        subheading="Everyone who can see and edit this project."
      />
      <TextContentHeading
        align="center"
        heading="Team members"
        subheading="Everyone who can see and edit this project."
      />
    </Flex>
  ),
};

/** `TextContentTitle` pairs a `title` (Title Hero, Title Page on mobile) with an optional `subtitle`. For the top of a page or a hero. */
export const ContentTitle: Story = {
  render: () => (
    <Flex direction="column" gap="800">
      <TextContentTitle
        title="Know where every order is"
        subtitle="Orbit Analytics tracks orders from checkout to delivery."
      />
      <TextContentTitle
        align="center"
        title="Know where every order is"
        subtitle="Orbit Analytics tracks orders from checkout to delivery."
      />
    </Flex>
  ),
};
