import type { Meta, StoryObj } from "@storybook/react";
import { IconHeart, IconSettings, IconStar } from "icons";
import { Flex } from "layout";
import { Button, Icon, IconButton, Text, TextSmall } from "primitives";

/**
 * Icons are small line drawings that stand in for a word or sit next to one: a star to
 * favourite, a gear for settings. Every icon in `icons` (IconStar, IconHeart, IconSettings and
 * 284 more) is its own component with one `size` prop from `14` to `48`, and takes its colour
 * from the component around it. Icon is the frame they all share; in a screen you place a named
 * icon, not Icon. The full gallery is under Foundations / Icons. For a clickable icon use Icon
 * Button.
 */
const meta: Meta<typeof Icon> = {
  component: Icon,
  title: "SDS Primitives/Icon",
  parameters: { layout: "centered" },
  args: {
    size: "16",
  },
  argTypes: {
    size: {
      control: "select",
      options: ["14", "16", "20", "24", "32", "40", "48"],
    },
  },
  render: (args) => <IconStar size={args.size} />,
};
export default meta;
type Story = StoryObj<typeof Icon>;

/** Every prop as a control, shown on IconStar. Start here to try sizes. */
export const Playground: Story = {};

/** All seven sizes. `16` is the default and matches body text; `24` and up are for illustration. */
export const Sizes: Story = {
  render: () => (
    <Flex gap="400" alignSecondary="end">
      {(["14", "16", "20", "24", "32", "40", "48"] as const).map((size) => (
        <Flex key={size} direction="column" gap="100" alignSecondary="center">
          <IconStar size={size} />
          <TextSmall>{size}</TextSmall>
        </Flex>
      ))}
    </Flex>
  ),
};

/** Inside a Button next to the label, and alone inside an Icon Button. */
export const InButton: Story = {
  render: () => (
    <Flex gap="300" alignSecondary="center">
      <Button>
        <IconStar />
        Add to favourites
      </Button>
      <IconButton aria-label="Settings" variant="neutral">
        <IconSettings />
      </IconButton>
    </Flex>
  ),
};

/** Inline with Text. The icon sits in the line like a character. */
export const InText: Story = {
  render: () => (
    <Text>
      <IconHeart /> Saved by 12 people
    </Text>
  ),
};
