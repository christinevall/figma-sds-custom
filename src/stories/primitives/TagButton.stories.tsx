import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { TagButton } from "primitives";

/**
 * A tag people can press: to open everything in a category, to jump to a topic, to apply a
 * saved filter. It looks like Tag and takes the same `scheme` and `variant`, plus `onPress` or
 * `href`. For a label that only classifies use Tag; for tags that switch on and off use Tag
 * Toggle.
 */
const meta: Meta<typeof TagButton> = {
  component: TagButton,
  title: "SDS Primitives/Tags/Tag Button",
  parameters: { layout: "centered" },
  args: {
    children: "Design",
    scheme: "brand",
    variant: "primary",
  },
  argTypes: {
    children: { control: "text" },
    scheme: {
      control: "select",
      options: ["brand", "danger", "positive", "warning", "neutral"],
    },
    variant: { control: "select", options: ["primary", "secondary"] },
    href: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof TagButton>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** The default scheme, for topics and categories. */
export const Brand: Story = { args: { scheme: "brand", children: "Design" } };

/** Something that needs attention: pressing it opens the problem. */
export const Danger: Story = {
  args: { scheme: "danger", children: "3 failed" },
};

/** Done or good. */
export const Positive: Story = {
  args: { scheme: "positive", children: "12 delivered" },
};

/** Waiting or at risk. */
export const Warning: Story = {
  args: { scheme: "warning", children: "4 pending" },
};

/** No meaning attached. */
export const Neutral: Story = {
  args: { scheme: "neutral", children: "Archive" },
};

/** `variant="secondary"` in every scheme. Lighter, for tags among other content. */
export const Secondary: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center" wrap>
      <TagButton {...args} scheme="brand" variant="secondary">
        Design
      </TagButton>
      <TagButton {...args} scheme="danger" variant="secondary">
        3 failed
      </TagButton>
      <TagButton {...args} scheme="positive" variant="secondary">
        12 delivered
      </TagButton>
      <TagButton {...args} scheme="warning" variant="secondary">
        4 pending
      </TagButton>
      <TagButton {...args} scheme="neutral" variant="secondary">
        Archive
      </TagButton>
    </Flex>
  ),
};

/** With `href` the same component renders as a link, for example to a category page. */
export const AsLink: Story = {
  args: { href: "https://example.com/topics/design", children: "Design" },
};

/** Every scheme in both variants in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(["brand", "danger", "positive", "warning", "neutral"] as const).map(
        (scheme) => (
          <Flex key={scheme} gap="300" alignSecondary="center">
            <TagButton scheme={scheme} variant="primary">
              {scheme}
            </TagButton>
            <TagButton scheme={scheme} variant="secondary">
              {scheme}
            </TagButton>
          </Flex>
        ),
      )}
    </Flex>
  ),
};
