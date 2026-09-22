import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Slider, SliderField, SliderOutput, SliderThumb, SliderTrack } from "primitives";

/**
 * A track with a thumb to pick a number in a range, with label, optional description and the
 * current value in one piece. Use it when the exact number matters less than the feel: volume,
 * brightness, a price range. Pass an array as the value for a range with two thumbs. For a precise
 * number use Input Field with `type="number"`. `Slider`, `SliderTrack`, `SliderThumb` and
 * `SliderOutput` are the parts for custom layouts. Horizontal only for now.
 */
const meta: Meta<typeof SliderField> = {
  component: SliderField,
  subcomponents: { Slider, SliderTrack, SliderThumb, SliderOutput },
  title: "SDS Primitives/Inputs/Slider",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Volume",
    description: "Applies to notifications only.",
    defaultValue: 40,
    minValue: 0,
    maxValue: 100,
    step: 1,
    showOutput: true,
    isDisabled: false,
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    minValue: { control: "number" },
    maxValue: { control: "number" },
    step: { control: "number" },
    showOutput: { control: "boolean" },
    isDisabled: { control: "boolean" },
    thumbLabels: { control: "object" },
  },
};
export default meta;
type Story = StoryObj<typeof SliderField>;

/** Every prop as a control. Drag the thumb or use the arrow keys. */
export const Playground: Story = {};

/** One thumb, one number. `defaultValue` is a single number. */
export const SingleValue: Story = { args: { defaultValue: 40, showOutput: false } };

/** Two thumbs for a range. `defaultValue` is an array; `thumbLabels` names each thumb for screen readers and the form data. */
export const Range: Story = {
  args: {
    label: "Price",
    description: "Show products in this range.",
    name: "price",
    defaultValue: [20, 80],
    thumbLabels: ["Minimum", "Maximum"],
  },
};

/** `showOutput` prints the current value next to the label, so people see the number they picked. */
export const WithOutput: Story = { args: { showOutput: true } };

/** `minValue`, `maxValue` and `step` set the range and how far the thumb jumps. */
export const MinMaxStep: Story = {
  args: {
    label: "Discount",
    description: "In steps of 5 percent.",
    minValue: 0,
    maxValue: 50,
    step: 5,
    defaultValue: 10,
  },
};

/** `isDisabled`: greyed out, the thumb cannot be moved. */
export const Disabled: Story = { args: { isDisabled: true } };

/** Single value, range, with output, custom steps and disabled in one view. */
export const AllStates: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <SliderField label="Volume" defaultValue={40} />
      <SliderField label="Price" name="price" defaultValue={[20, 80]} thumbLabels={["Minimum", "Maximum"]} showOutput />
      <SliderField label="Volume" defaultValue={40} showOutput />
      <SliderField label="Discount" minValue={0} maxValue={50} step={5} defaultValue={10} showOutput />
      <SliderField label="Volume" defaultValue={40} showOutput isDisabled />
    </Flex>
  ),
};
