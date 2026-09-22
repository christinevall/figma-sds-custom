import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { Button, ButtonGroup } from "primitives";

/**
 * Lays out two or more buttons with the right gap and alignment, for example Cancel and Save at
 * the end of a form or dialog. `start` is the default, `end` suits dialog footers, `center` suits
 * empty states, `justify` gives every button the same share of the width, and `stack` puts them
 * under each other at full width for narrow places. A single button needs no group.
 */
const meta: Meta<typeof ButtonGroup> = {
  component: ButtonGroup,
  title: "SDS Primitives/Buttons/Button Group",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 360 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    align: "start",
    children: [
      <Button key="cancel" variant="neutral">
        Cancel
      </Button>,
      <Button key="save">Save</Button>,
    ],
  },
  argTypes: {
    align: {
      control: "select",
      options: ["start", "end", "center", "justify", "stack"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof ButtonGroup>;

/** Every prop as a control. The group sits in a 360px wide box so the alignment is visible. */
export const Playground: Story = {};

/** Buttons at the start of the row. The default. */
export const Start: Story = { args: { align: "start" } };

/** Buttons at the end of the row, as in a dialog footer. */
export const End: Story = { args: { align: "end" } };

/** Buttons centred, as under an empty state. */
export const Center: Story = { args: { align: "center" } };

/** Every button takes an equal share of the width. */
export const Justify: Story = { args: { align: "justify" } };

/** Buttons under each other, each at full width. For narrow columns and small screens. */
export const Stack: Story = { args: { align: "stack" } };

/** All five alignments in one view. */
export const AllAlignments: Story = {
  render: () => (
    <Flex direction="column" gap="600">
      {(["start", "end", "center", "justify", "stack"] as const).map((align) => (
        <ButtonGroup key={align} align={align}>
          <Button variant="neutral">Cancel</Button>
          <Button>Save</Button>
        </ButtonGroup>
      ))}
    </Flex>
  ),
};
