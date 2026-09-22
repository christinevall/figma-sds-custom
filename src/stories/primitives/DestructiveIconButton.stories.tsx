import type { Meta, StoryObj } from "@storybook/react";
import { IconTrash } from "icons";
import { Flex } from "layout";
import { DestructiveIconButton } from "primitives";

/**
 * An icon-only button for destructive actions, for example the trash icon that removes a row.
 * `aria-label` is required because there is no visible text. It is a separate component and not a
 * variant of Icon Button for the same reason Button Danger is separate from Button: a destructive
 * action is a deliberate separate import, never one dropdown flip away from a normal one. For a
 * destructive action with a label use Button Danger; for a normal icon action use Icon Button.
 */
const meta: Meta<typeof DestructiveIconButton> = {
  component: DestructiveIconButton,
  title: "SDS Primitives/Buttons/Destructive Icon Button",
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Delete item",
    children: <IconTrash />,
    variant: "danger-primary",
    size: "medium",
    isDisabled: false,
  },
  argTypes: {
    variant: { control: "select", options: ["danger-primary", "danger-subtle"] },
    size: { control: "select", options: ["small", "medium"] },
    "aria-label": { control: "text" },
    isDisabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof DestructiveIconButton>;

/** Every prop as a control. The icon is a child; swap it in code. */
export const Playground: Story = {};

/** The one destructive icon action on a screen. */
export const DangerPrimary: Story = { args: { variant: "danger-primary" } };

/** A quiet destructive icon action, for example "Remove" at the end of a table row. */
export const DangerSubtle: Story = { args: { variant: "danger-subtle" } };

/** Two sizes. `medium` is the default; `small` fits dense rows. */
export const Sizes: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <DestructiveIconButton {...args} size="small" aria-label="Delete item, small" />
      <DestructiveIconButton {...args} size="medium" aria-label="Delete item, medium" />
    </Flex>
  ),
};

/** `isDisabled` on each variant. */
export const Disabled: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <DestructiveIconButton {...args} variant="danger-primary" isDisabled />
      <DestructiveIconButton {...args} variant="danger-subtle" isDisabled />
    </Flex>
  ),
};

/** With `href` the same component renders as a link, for example to a "Delete account" page. */
export const AsLink: Story = {
  args: {
    href: "https://example.com/account/delete",
    "aria-label": "Delete account",
  },
};

/** Both variants in both sizes, enabled and disabled, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(["danger-primary", "danger-subtle"] as const).map((variant) => (
        <Flex key={variant} gap="300" alignSecondary="center">
          <DestructiveIconButton variant={variant} size="small" aria-label="Delete">
            <IconTrash />
          </DestructiveIconButton>
          <DestructiveIconButton variant={variant} size="medium" aria-label="Delete">
            <IconTrash />
          </DestructiveIconButton>
          <DestructiveIconButton variant={variant} size="small" aria-label="Delete" isDisabled>
            <IconTrash />
          </DestructiveIconButton>
          <DestructiveIconButton variant={variant} size="medium" aria-label="Delete" isDisabled>
            <IconTrash />
          </DestructiveIconButton>
        </Flex>
      ))}
    </Flex>
  ),
};
