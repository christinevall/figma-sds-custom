import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Tag } from "primitives";

/**
 * A tag is a short label that classifies something: an order status, a category, a filter that
 * is applied. `scheme` gives it meaning by colour (`brand`, `danger`, `positive`, `warning`,
 * `neutral`), `variant="secondary"` tones it down, and `onRemove` adds a small close button. For
 * a tag people can press use Tag Button; for tags that switch on and off use Tag Toggle.
 */
const meta: Meta<typeof Tag> = {
  component: Tag,
  title: "SDS Primitives/Tags/Tag",
  parameters: { layout: "centered" },
  args: {
    children: "Shipped",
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
  },
};
export default meta;
type Story = StoryObj<typeof Tag>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** The default scheme, for categories and states without a positive or negative meaning. */
export const Brand: Story = { args: { scheme: "brand", children: "New" } };

/** Something went wrong or needs attention now: overdue, failed, blocked. */
export const Danger: Story = { args: { scheme: "danger", children: "Overdue" } };

/** Done or good: paid, delivered, approved. */
export const Positive: Story = { args: { scheme: "positive", children: "Paid" } };

/** Waiting or at risk: pending, expiring soon. */
export const Warning: Story = { args: { scheme: "warning", children: "Pending" } };

/** No meaning attached: draft, archived, a plain category. */
export const Neutral: Story = { args: { scheme: "neutral", children: "Draft" } };

/** `variant="secondary"` in every scheme. Lighter, for tags that sit among other content. */
export const Secondary: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center" wrap>
      <Tag {...args} scheme="brand" variant="secondary">
        New
      </Tag>
      <Tag {...args} scheme="danger" variant="secondary">
        Overdue
      </Tag>
      <Tag {...args} scheme="positive" variant="secondary">
        Paid
      </Tag>
      <Tag {...args} scheme="warning" variant="secondary">
        Pending
      </Tag>
      <Tag {...args} scheme="neutral" variant="secondary">
        Draft
      </Tag>
    </Flex>
  ),
};

/** `onRemove` adds a close button, for applied filters or selected items people can take away. */
export const Removable: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center" wrap>
      <Tag {...args} scheme="brand" onRemove={() => {}}>
        New
      </Tag>
      <Tag {...args} scheme="danger" onRemove={() => {}}>
        Overdue
      </Tag>
      <Tag {...args} scheme="positive" onRemove={() => {}}>
        Paid
      </Tag>
      <Tag {...args} scheme="warning" onRemove={() => {}}>
        Pending
      </Tag>
      <Tag {...args} scheme="neutral" onRemove={() => {}}>
        Draft
      </Tag>
    </Flex>
  ),
};

/** Every scheme in both variants, plain and removable, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(["brand", "danger", "positive", "warning", "neutral"] as const).map(
        (scheme) => (
          <Flex key={scheme} gap="300" alignSecondary="center">
            <Tag scheme={scheme} variant="primary">
              {scheme}
            </Tag>
            <Tag scheme={scheme} variant="secondary">
              {scheme}
            </Tag>
            <Tag scheme={scheme} variant="primary" onRemove={() => {}}>
              {scheme}
            </Tag>
            <Tag scheme={scheme} variant="secondary" onRemove={() => {}}>
              {scheme}
            </Tag>
          </Flex>
        ),
      )}
    </Flex>
  ),
};
