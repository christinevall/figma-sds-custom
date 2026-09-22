import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Radio, RadioField, RadioGroup } from "primitives";

/**
 * A set of options where exactly one can be chosen, each with a label and optional description.
 * A `RadioField` only works inside a `RadioGroup`: the group holds the label, the selected value,
 * required, disabled and error state, and the `name` for the form. Use it for two to four options
 * people should see at once, for example a shipping method. For more options use Select Field; to
 * tick several options use Checkbox. `Radio` is the bare circle for custom layouts.
 */
const meta: Meta<typeof RadioField> = {
  component: RadioField,
  subcomponents: { RadioGroup, Radio },
  title: "SDS Primitives/Inputs/Radio",
  parameters: { layout: "centered" },
  args: {
    label: "Standard shipping",
    description: "3 to 5 business days, free",
    value: "standard",
    isDisabled: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    value: { control: "text" },
    isDisabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof RadioField>;

/** One `RadioField` with every prop as a control, inside the `RadioGroup` it needs. */
export const Playground: Story = {
  render: (args) => (
    <RadioGroup aria-label="Shipping method">
      <RadioField {...args} />
    </RadioGroup>
  ),
};

/** The usual case: a labelled group with a few options, nothing selected yet. */
export const Group: Story = {
  render: () => (
    <RadioGroup name="shipping" label="Shipping method" description="Delivery times are estimates.">
      <RadioField value="standard" label="Standard" description="3 to 5 business days, free" />
      <RadioField value="express" label="Express" description="Next business day, 9.90" />
      <RadioField value="pickup" label="Pick up in store" description="Ready in 2 hours" />
    </RadioGroup>
  ),
};

/** An option selected from the start, via the group's `defaultValue`. */
export const GroupPreselected: Story = {
  render: () => (
    <RadioGroup name="shipping" label="Shipping method" defaultValue="express">
      <RadioField value="standard" label="Standard" description="3 to 5 business days, free" />
      <RadioField value="express" label="Express" description="Next business day, 9.90" />
      <RadioField value="pickup" label="Pick up in store" description="Ready in 2 hours" />
    </RadioGroup>
  ),
};

/** `orientation="horizontal"` puts the options in a row. Good for short labels like Yes / No. */
export const Horizontal: Story = {
  render: () => (
    <RadioGroup name="gift" label="Is this a gift?" orientation="horizontal" defaultValue="no">
      <RadioField value="yes" label="Yes" />
      <RadioField value="no" label="No" />
    </RadioGroup>
  ),
};

/** `isDisabled` on the group disables every option; on a single `RadioField` only that option. */
export const Disabled: Story = {
  render: () => (
    <Flex gap="800">
      <RadioGroup name="shipping" label="Shipping method" defaultValue="standard" isDisabled>
        <RadioField value="standard" label="Standard" />
        <RadioField value="express" label="Express" />
        <RadioField value="pickup" label="Pick up in store" />
      </RadioGroup>
      <RadioGroup name="shipping-partial" label="Shipping method" defaultValue="standard">
        <RadioField value="standard" label="Standard" />
        <RadioField value="express" label="Express" />
        <RadioField value="pickup" label="Pick up in store" description="Not available today" isDisabled />
      </RadioGroup>
    </Flex>
  ),
};

/** `isRequired` on the group: one option must be chosen to submit the form. Nothing changes visually until then. */
export const Required: Story = {
  render: () => (
    <RadioGroup name="shipping" label="Shipping method" isRequired>
      <RadioField value="standard" label="Standard" />
      <RadioField value="express" label="Express" />
      <RadioField value="pickup" label="Pick up in store" />
    </RadioGroup>
  ),
};

/** `isInvalid` and `errorMessage` on the group. */
export const Error: Story = {
  render: () => (
    <RadioGroup
      name="shipping"
      label="Shipping method"
      isInvalid
      errorMessage="Choose how you want the order delivered."
    >
      <RadioField value="standard" label="Standard" />
      <RadioField value="express" label="Express" />
      <RadioField value="pickup" label="Pick up in store" />
    </RadioGroup>
  ),
};

/** Unselected, preselected, horizontal, disabled and error in one view. */
export const AllStates: Story = {
  render: () => (
    <Flex direction="column" gap="600">
      <RadioGroup name="a" label="Shipping method">
        <RadioField value="standard" label="Standard" />
        <RadioField value="express" label="Express" />
      </RadioGroup>
      <RadioGroup name="b" label="Shipping method" defaultValue="express">
        <RadioField value="standard" label="Standard" />
        <RadioField value="express" label="Express" />
      </RadioGroup>
      <RadioGroup name="c" label="Is this a gift?" orientation="horizontal" defaultValue="no">
        <RadioField value="yes" label="Yes" />
        <RadioField value="no" label="No" />
      </RadioGroup>
      <RadioGroup name="d" label="Shipping method" defaultValue="standard" isDisabled>
        <RadioField value="standard" label="Standard" />
        <RadioField value="express" label="Express" />
      </RadioGroup>
      <RadioGroup
        name="e"
        label="Shipping method"
        isInvalid
        errorMessage="Choose how you want the order delivered."
      >
        <RadioField value="standard" label="Standard" />
        <RadioField value="express" label="Express" />
      </RadioGroup>
    </Flex>
  ),
};
