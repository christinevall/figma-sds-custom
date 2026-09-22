import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Switch, SwitchField, SwitchGroup } from "primitives";

/**
 * A toggle for a setting that takes effect immediately, with its label and optional description
 * in one piece: notifications on, dark mode off. Group related toggles with `SwitchGroup`. For an
 * option that is saved with a form use Checkbox. `Switch` is the bare toggle for custom layouts.
 */
const meta: Meta<typeof SwitchField> = {
  component: SwitchField,
  subcomponents: { SwitchGroup, Switch },
  title: "SDS Primitives/Inputs/Switch",
  parameters: { layout: "centered" },
  args: {
    label: "Email notifications",
    description: "Get an email when an order ships.",
    defaultSelected: false,
    isDisabled: false,
    isReadOnly: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    defaultSelected: { control: "boolean" },
    isDisabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof SwitchField>;

/** Every prop as a control. Click the toggle or the label to flip it. */
export const Playground: Story = {};

/** Off. The default. */
export const Off: Story = { args: { defaultSelected: false } };

/** On from the start, via `defaultSelected`. */
export const On: Story = { args: { defaultSelected: true } };

/** `isDisabled`, off and on. */
export const Disabled: Story = {
  render: (args) => (
    <Flex gap="600">
      <SwitchField {...args} isDisabled />
      <SwitchField {...args} isDisabled defaultSelected />
    </Flex>
  ),
};

/** `isReadOnly`: shows the state but cannot be flipped. Looks like the default toggle. */
export const ReadOnly: Story = { args: { isReadOnly: true, defaultSelected: true } };

/** Label only, no description. */
export const WithoutDescription: Story = {
  render: () => <SwitchField label="Dark mode" />,
};

/** Related settings stacked with `SwitchGroup`. */
export const Group: Story = {
  render: () => (
    <SwitchGroup>
      <SwitchField label="Email notifications" description="Get an email when an order ships." defaultSelected />
      <SwitchField label="Text messages" description="Delivery updates by SMS." />
      <SwitchField label="Weekly summary" description="One email every Monday." />
    </SwitchGroup>
  ),
};

/** Off, on, disabled, read-only and without description in one view. */
export const AllStates: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <SwitchField label="Email notifications" description="Get an email when an order ships." />
      <SwitchField label="Email notifications" description="Get an email when an order ships." defaultSelected />
      <SwitchField label="Email notifications" isDisabled />
      <SwitchField label="Email notifications" isDisabled defaultSelected />
      <SwitchField label="Email notifications" isReadOnly defaultSelected />
      <SwitchField label="Dark mode" />
    </Flex>
  ),
};
