import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Textarea, TextareaField } from "primitives";

/**
 * A multi-line text field with its label, optional description and error message in one piece.
 * Use it for notes, messages and anything longer than a line. For a single line use Input Field.
 * `Textarea` is the bare textarea for when you build your own field layout.
 */
const meta: Meta<typeof TextareaField> = {
  component: TextareaField,
  subcomponents: { Textarea },
  title: "SDS Primitives/Inputs/Textarea Field",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Delivery notes",
    description: "Anything the courier should know.",
    placeholder: "Leave the parcel at the front desk",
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
    isRequired: { control: "boolean" },
    isDisabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
    isInvalid: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof TextareaField>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** Label above, description below. The usual form field. */
export const Default: Story = {
  args: { label: "Delivery notes", description: "Anything the courier should know." },
};

/** With a value, via `defaultValue`. Drag the corner to make it taller. */
export const Filled: Story = {
  args: { defaultValue: "Ring twice. The bell at the side entrance is broken." },
};

/** `isResizable={false}` removes the drag handle. It works on the bare `Textarea`; `TextareaField` does not pass the prop through yet, so the field stays resizable. */
export const NotResizable: Story = {
  render: () => (
    <Textarea
      aria-label="Delivery notes"
      isResizable={false}
      placeholder="Leave the parcel at the front desk"
    />
  ),
};

/** `isRequired` marks the field as required. Nothing changes visually until the form is submitted; the browser then flags an empty field and the error appears. */
export const Required: Story = { args: { isRequired: true } };

/** `isDisabled`: greyed out, cannot be focused, edited or resized. */
export const Disabled: Story = {
  args: { isDisabled: true, defaultValue: "Ring twice." },
};

/** `isInvalid` turns the border red and shows `errorMessage` under the field. */
export const Error: Story = {
  args: {
    defaultValue: "Ring twice. The bell at the side entrance is broken. Also the gate code changed last week, the new one is on the note by the door, and please do not leave it in the rain.",
    isInvalid: true,
    errorMessage: "Keep it under 140 characters.",
  },
};

/** Default, filled, required, disabled and error in one view. */
export const AllStates: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <TextareaField
        label="Delivery notes"
        placeholder="Leave the parcel at the front desk"
        description="Anything the courier should know."
      />
      <TextareaField label="Delivery notes" defaultValue="Ring twice." />
      <TextareaField label="Delivery notes" placeholder="Leave the parcel at the front desk" isRequired />
      <TextareaField label="Delivery notes" defaultValue="Ring twice." isDisabled />
      <TextareaField
        label="Delivery notes"
        defaultValue="Ring twice."
        isInvalid
        errorMessage="Keep it under 140 characters."
      />
    </Flex>
  ),
};
