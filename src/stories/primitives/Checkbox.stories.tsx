import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Checkbox, CheckboxField, CheckboxGroup } from "primitives";

/**
 * A box to switch one option on or off, with its label, optional description and error message
 * in one piece. Use it for consent and settings that are saved with a form, and `CheckboxGroup`
 * when people may tick several options from a list. To pick exactly one option use Radio; for a
 * setting that takes effect immediately use Switch. `Checkbox` is the bare box for custom layouts.
 */
const meta: Meta<typeof CheckboxField> = {
  component: CheckboxField,
  subcomponents: { CheckboxGroup, Checkbox },
  title: "SDS Primitives/Inputs/Checkbox",
  parameters: { layout: "centered" },
  args: {
    label: "Send me order updates",
    description: "One email per shipment.",
    defaultSelected: false,
    isIndeterminate: false,
    isRequired: false,
    isDisabled: false,
    isReadOnly: false,
    isInvalid: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    errorMessage: { control: "text" },
    defaultSelected: { control: "boolean" },
    isIndeterminate: { control: "boolean" },
    isRequired: { control: "boolean" },
    isDisabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
    isInvalid: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof CheckboxField>;

/** Every prop as a control. Click the box or the label to toggle it. */
export const Playground: Story = {};

/** Off. The default. */
export const Unchecked: Story = { args: { defaultSelected: false } };

/** On from the start, via `defaultSelected`. */
export const Checked: Story = { args: { defaultSelected: true } };

/** `isIndeterminate` shows a dash: some, but not all, of the options it stands for are on. Used for a "select all" box. */
export const Indeterminate: Story = {
  args: { label: "Select all orders", description: "3 of 8 selected", isIndeterminate: true },
};

/** `isDisabled`, unchecked and checked. */
export const Disabled: Story = {
  render: (args) => (
    <Flex gap="600">
      <CheckboxField {...args} isDisabled />
      <CheckboxField {...args} isDisabled defaultSelected />
    </Flex>
  ),
};

/** `isRequired`: the box must be ticked to submit the form. Nothing changes visually until then. */
export const Required: Story = {
  args: { label: "I agree to the terms", description: "Required to place the order.", isRequired: true },
};

/** `isInvalid` turns the box red and shows `errorMessage`. */
export const Error: Story = {
  args: {
    label: "I agree to the terms",
    isInvalid: true,
    errorMessage: "You need to agree before we can place the order.",
  },
};

/** Several options under one label, via `CheckboxGroup`. Each `CheckboxField` needs a `value`; the group's `name` goes into the form data. */
export const Group: Story = {
  render: () => (
    <CheckboxGroup name="notifications" label="Notify me about" description="Pick as many as you like.">
      <CheckboxField value="email" label="Email" />
      <CheckboxField value="sms" label="Text message" />
      <CheckboxField value="push" label="Push notification" />
    </CheckboxGroup>
  ),
};

/** Some options on from the start, via the group's `defaultValue`. */
export const GroupPreselected: Story = {
  render: () => (
    <CheckboxGroup name="notifications" label="Notify me about" defaultValue={["email", "push"]}>
      <CheckboxField value="email" label="Email" />
      <CheckboxField value="sms" label="Text message" />
      <CheckboxField value="push" label="Push notification" />
    </CheckboxGroup>
  ),
};

/** `isDisabled` on the group disables every option. */
export const GroupDisabled: Story = {
  render: () => (
    <CheckboxGroup name="notifications" label="Notify me about" defaultValue={["email"]} isDisabled>
      <CheckboxField value="email" label="Email" />
      <CheckboxField value="sms" label="Text message" />
      <CheckboxField value="push" label="Push notification" />
    </CheckboxGroup>
  ),
};

/** `isInvalid` and `errorMessage` on the group, for example when at least one option is needed. */
export const GroupError: Story = {
  render: () => (
    <CheckboxGroup
      name="notifications"
      label="Notify me about"
      isInvalid
      errorMessage="Choose at least one way to reach you."
    >
      <CheckboxField value="email" label="Email" />
      <CheckboxField value="sms" label="Text message" />
      <CheckboxField value="push" label="Push notification" />
    </CheckboxGroup>
  ),
};

/** Unchecked, checked, indeterminate, disabled, error and a group in one view. */
export const AllStates: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <CheckboxField label="Send me order updates" description="One email per shipment." />
      <CheckboxField label="Send me order updates" defaultSelected />
      <CheckboxField label="Select all orders" isIndeterminate />
      <CheckboxField label="Send me order updates" isDisabled />
      <CheckboxField label="Send me order updates" isDisabled defaultSelected />
      <CheckboxField
        label="I agree to the terms"
        isInvalid
        errorMessage="You need to agree before we can place the order."
      />
      <CheckboxGroup name="notifications" label="Notify me about" defaultValue={["email"]}>
        <CheckboxField value="email" label="Email" />
        <CheckboxField value="sms" label="Text message" />
      </CheckboxGroup>
    </Flex>
  ),
};
