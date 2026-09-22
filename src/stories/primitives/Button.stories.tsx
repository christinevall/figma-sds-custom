import type { Meta, StoryObj } from "@storybook/react";
import { IconArrowRight, IconPlus } from "icons";
import { Flex } from "layout";
import { Button } from "primitives";

/**
 * A button starts an action: save, continue, add. `primary` is the one action you want people to
 * take on a screen, `neutral` sits next to it for the alternative, and `subtle` is for actions
 * that should not compete for attention. For a destructive action use Button Danger, for a button
 * that only shows an icon use Icon Button, and for text that only navigates use Link.
 */
const meta: Meta<typeof Button> = {
  component: Button,
  title: "SDS Primitives/Buttons/Button",
  parameters: { layout: "centered" },
  args: {
    children: "Save changes",
    variant: "primary",
    size: "medium",
    isDisabled: false,
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "neutral", "subtle"] },
    size: { control: "select", options: ["small", "medium"] },
    children: { control: "text" },
    isDisabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Button>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** The one main action on a screen. Use it once per view. */
export const Primary: Story = { args: { variant: "primary" } };

/** The alternative next to a primary action, for example Cancel next to Save. */
export const Neutral: Story = { args: { variant: "neutral" } };

/** Low-emphasis actions that should not pull attention, for example in a toolbar or a table row. */
export const Subtle: Story = { args: { variant: "subtle" } };

/** Two sizes. `medium` is the default; `small` fits dense places like table rows and notifications. */
export const Sizes: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <Button {...args} size="small">
        Small
      </Button>
      <Button {...args} size="medium">
        Medium
      </Button>
    </Flex>
  ),
};

/** `isDisabled` on each variant. The button stays in the layout but cannot be pressed. */
export const Disabled: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <Button {...args} variant="primary" isDisabled>
        Primary
      </Button>
      <Button {...args} variant="neutral" isDisabled>
        Neutral
      </Button>
      <Button {...args} variant="subtle" isDisabled>
        Subtle
      </Button>
    </Flex>
  ),
};

/** Icons are children, before or after the label. There is no icon prop; place any icon from `icons`. */
export const WithIcon: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <Button {...args}>
        <IconPlus />
        Add item
      </Button>
      <Button {...args} variant="neutral">
        Continue
        <IconArrowRight />
      </Button>
    </Flex>
  ),
};

/** With `href` the same component renders as a link. Use it when the action is navigation. */
export const AsLink: Story = {
  args: { href: "https://example.com", children: "Open example.com" },
};

/** Every variant in both sizes, enabled and disabled, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(["primary", "neutral", "subtle"] as const).map((variant) => (
        <Flex key={variant} gap="300" alignSecondary="center">
          <Button variant={variant} size="small">
            {variant}
          </Button>
          <Button variant={variant} size="medium">
            {variant}
          </Button>
          <Button variant={variant} size="small" isDisabled>
            {variant}
          </Button>
          <Button variant={variant} size="medium" isDisabled>
            {variant}
          </Button>
        </Flex>
      ))}
    </Flex>
  ),
};
