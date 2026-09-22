import type { Meta, StoryObj } from "@storybook/react";
import { IconPlus, IconSearch, IconSettings } from "icons";
import { Flex } from "layout";
import { IconButton } from "primitives";

/**
 * A button that shows only an icon, for actions people recognise at a glance: add, search, open
 * settings. Because there is no visible text, `aria-label` is required and names the action for
 * screen readers and tooltips. Same variants and sizes as Button. For an action that needs a word
 * use Button; for a destructive icon-only action use Destructive Icon Button.
 */
const meta: Meta<typeof IconButton> = {
  component: IconButton,
  title: "SDS Primitives/Buttons/Icon Button",
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Add item",
    children: <IconPlus />,
    variant: "primary",
    size: "medium",
    isDisabled: false,
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "neutral", "subtle"] },
    size: { control: "select", options: ["small", "medium"] },
    "aria-label": { control: "text" },
    isDisabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof IconButton>;

/** Every prop as a control. The icon is a child; swap it in code. */
export const Playground: Story = {};

/** The main icon action on a screen, for example a floating "Add". */
export const Primary: Story = { args: { variant: "primary" } };

/** A secondary icon action next to other controls. */
export const Neutral: Story = { args: { variant: "neutral" } };

/** Low-emphasis icon actions in toolbars, table rows and inputs. */
export const Subtle: Story = { args: { variant: "subtle" } };

/** Two sizes. `medium` is the default; `small` fits inside inputs and dense rows. */
export const Sizes: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <IconButton {...args} size="small" aria-label="Add item, small" />
      <IconButton {...args} size="medium" aria-label="Add item, medium" />
    </Flex>
  ),
};

/** `isDisabled` on each variant. */
export const Disabled: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <IconButton {...args} variant="primary" isDisabled />
      <IconButton {...args} variant="neutral" isDisabled />
      <IconButton {...args} variant="subtle" isDisabled />
    </Flex>
  ),
};

/** With `href` the same component renders as a link. Use it when the icon leads somewhere. */
export const AsLink: Story = {
  args: {
    href: "https://example.com/settings",
    "aria-label": "Open settings",
    children: <IconSettings />,
  },
};

/** Every variant in both sizes, enabled and disabled, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(["primary", "neutral", "subtle"] as const).map((variant) => (
        <Flex key={variant} gap="300" alignSecondary="center">
          <IconButton variant={variant} size="small" aria-label="Search">
            <IconSearch />
          </IconButton>
          <IconButton variant={variant} size="medium" aria-label="Search">
            <IconSearch />
          </IconButton>
          <IconButton variant={variant} size="small" aria-label="Search" isDisabled>
            <IconSearch />
          </IconButton>
          <IconButton variant={variant} size="medium" aria-label="Search" isDisabled>
            <IconSearch />
          </IconButton>
        </Flex>
      ))}
    </Flex>
  ),
};
