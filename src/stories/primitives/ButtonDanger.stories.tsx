import type { Meta, StoryObj } from "@storybook/react";
import { IconTrash } from "icons";
import { Flex } from "layout";
import { ButtonDanger } from "primitives";

/**
 * A button for destructive actions: delete, remove, discard. `danger-primary` is the one
 * destructive action on a screen, usually the confirm step of a delete dialog; `danger-subtle` is
 * for a destructive action that should not dominate, for example "Remove" in a list row. Button
 * Danger is a separate component and not a variant of Button, on purpose: the shared type holds
 * all five variants, Button subtracts the two danger ones and Button Danger subtracts the three
 * normal ones, so a destructive button is a separate import and nobody reaches "danger" by
 * flipping a dropdown on a normal button. This mirrors Figma's SDS library, where Button Danger
 * is its own component set. For a normal action use Button, for an icon-only destructive action
 * use Destructive Icon Button.
 */
const meta: Meta<typeof ButtonDanger> = {
  component: ButtonDanger,
  title: "SDS Primitives/Buttons/Button Danger",
  parameters: { layout: "centered" },
  args: {
    children: "Delete project",
    variant: "danger-primary",
    size: "medium",
    isDisabled: false,
  },
  argTypes: {
    variant: { control: "select", options: ["danger-primary", "danger-subtle"] },
    size: { control: "select", options: ["small", "medium"] },
    children: { control: "text" },
    isDisabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof ButtonDanger>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** The confirm step of a destructive action, for example "Delete" in a delete dialog. */
export const DangerPrimary: Story = { args: { variant: "danger-primary" } };

/** A destructive action that should not dominate, for example "Remove" in a list or table row. */
export const DangerSubtle: Story = { args: { variant: "danger-subtle" } };

/** Two sizes. `medium` is the default; `small` fits dense places like table rows. */
export const Sizes: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <ButtonDanger {...args} size="small">
        Small
      </ButtonDanger>
      <ButtonDanger {...args} size="medium">
        Medium
      </ButtonDanger>
    </Flex>
  ),
};

/** `isDisabled` on each variant. The button stays in the layout but cannot be pressed. */
export const Disabled: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <ButtonDanger {...args} variant="danger-primary" isDisabled>
        Danger primary
      </ButtonDanger>
      <ButtonDanger {...args} variant="danger-subtle" isDisabled>
        Danger subtle
      </ButtonDanger>
    </Flex>
  ),
};

/** Icons are children, before or after the label. There is no icon prop; place any icon from `icons`. */
export const WithIcon: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <ButtonDanger {...args}>
        <IconTrash />
        Delete project
      </ButtonDanger>
      <ButtonDanger {...args} variant="danger-subtle">
        <IconTrash />
        Remove
      </ButtonDanger>
    </Flex>
  ),
};

/** Both variants in both sizes, enabled and disabled, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(["danger-primary", "danger-subtle"] as const).map((variant) => (
        <Flex key={variant} gap="300" alignSecondary="center">
          <ButtonDanger variant={variant} size="small">
            {variant}
          </ButtonDanger>
          <ButtonDanger variant={variant} size="medium">
            {variant}
          </ButtonDanger>
          <ButtonDanger variant={variant} size="small" isDisabled>
            {variant}
          </ButtonDanger>
          <ButtonDanger variant={variant} size="medium" isDisabled>
            {variant}
          </ButtonDanger>
        </Flex>
      ))}
    </Flex>
  ),
};
