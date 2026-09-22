import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Input, InputField } from "primitives";

/**
 * A single-line text field with its label, optional description and error message in one piece.
 * Use it for names, emails, passwords, numbers and any short answer. For several lines of text
 * use Textarea Field, to pick from fixed options use Select Field, and for a search box with
 * suggestions use Search. `Input` is the bare input for when you build your own field layout.
 */
const meta: Meta<typeof InputField> = {
  component: InputField,
  subcomponents: { Input },
  title: "SDS Primitives/Inputs/Input Field",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Full name",
    description: "As shown on your ID.",
    placeholder: "Alex Rivera",
    type: "text",
    isRequired: false,
    isDisabled: false,
    isReadOnly: false,
    isInvalid: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    placeholder: { control: "text" },
    errorMessage: { control: "text" },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "tel", "url", "search"],
    },
    isRequired: { control: "boolean" },
    isDisabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
    isInvalid: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof InputField>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** Label above, description below. The usual form field. */
export const Default: Story = {
  args: { label: "Full name", description: "As shown on your ID." },
};

/** No value yet; the placeholder shows what to type. Placeholders are hints, not labels. */
export const Empty: Story = {
  args: {
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
    description: "We only use it for order updates.",
  },
};

/** With a value, via `defaultValue`. */
export const Filled: Story = {
  args: { label: "Email", type: "email", defaultValue: "alex.rivera@example.com" },
};

/** `isRequired` marks the field as required. Nothing changes visually until the form is submitted; the browser then flags an empty field and the error appears. */
export const Required: Story = { args: { isRequired: true } };

/** `isDisabled`: greyed out, cannot be focused or edited. */
export const Disabled: Story = {
  args: { isDisabled: true, defaultValue: "Alex Rivera" },
};

/** `isReadOnly`: the value can be selected and copied but not changed. Looks like the default field. */
export const ReadOnly: Story = {
  args: { isReadOnly: true, defaultValue: "Alex Rivera" },
};

/** `isInvalid` turns the border red and shows `errorMessage` under the field. */
export const Error: Story = {
  args: {
    label: "Email",
    type: "email",
    defaultValue: "alex.rivera@example",
    isInvalid: true,
    errorMessage: "Enter a valid email address.",
  },
};

/** No visible label. Give the field an `aria-label` so screen readers still know what it is. */
export const WithoutLabel: Story = {
  render: () => <InputField aria-label="Search orders" placeholder="Search orders" />,
};

/** `type` sets the keyboard and browser checks: `email`, `password`, `number` and the other HTML input types. */
export const Types: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <InputField label="Email" type="email" placeholder="you@example.com" />
      <InputField label="Password" type="password" defaultValue="correct-horse" />
      <InputField label="Quantity" type="number" defaultValue="2" />
    </Flex>
  ),
};

/** Default, filled, required, disabled, read-only and error in one view. */
export const AllStates: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <InputField label="Full name" placeholder="Alex Rivera" description="As shown on your ID." />
      <InputField label="Full name" defaultValue="Alex Rivera" />
      <InputField label="Full name" placeholder="Alex Rivera" isRequired />
      <InputField label="Full name" defaultValue="Alex Rivera" isDisabled />
      <InputField label="Full name" defaultValue="Alex Rivera" isReadOnly />
      <InputField
        label="Email"
        type="email"
        defaultValue="alex.rivera@example"
        isInvalid
        errorMessage="Enter a valid email address."
      />
    </Flex>
  ),
};
