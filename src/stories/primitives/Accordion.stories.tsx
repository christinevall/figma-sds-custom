import type { Meta, StoryObj } from "@storybook/react";
import {
  Accordion,
  AccordionItem,
  Text,
  TextHeading,
  TextList,
  TextListItem,
} from "primitives";

/**
 * An accordion stacks sections that open and close, so a long page of answers stays short. Use it
 * for FAQs, order details and other content people only need sometimes. For content that should
 * always be visible use Text with headings; for switching between views of equal weight use Tabs.
 * Each `AccordionItem` needs an `id` when you want to open it by default.
 */
const meta: Meta<typeof Accordion> = {
  component: Accordion,
  subcomponents: { AccordionItem },
  title: "SDS Primitives/Accordion",
  parameters: { layout: "centered" },
  args: {
    allowsMultipleExpanded: false,
    isDisabled: false,
  },
  argTypes: {
    allowsMultipleExpanded: { control: "boolean" },
    isDisabled: { control: "boolean" },
  },
  render: (args) => (
    <div style={{ width: 480 }}>
      <Accordion {...args}>
        <AccordionItem id="shipping" title="How long does shipping take?">
          Orders leave our warehouse within two working days. Delivery takes
          three to five days in most regions.
        </AccordionItem>
        <AccordionItem id="returns" title="Can I return an item?">
          Yes, within 30 days of delivery. Start a return from your order page
          and print the prepaid label.
        </AccordionItem>
        <AccordionItem id="payment" title="Which payment methods do you accept?">
          Credit and debit cards, bank transfer and invoice for business
          accounts.
        </AccordionItem>
      </Accordion>
    </div>
  ),
};
export default meta;
type Story = StoryObj<typeof Accordion>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** All items closed, the default. People open the one they need. */
export const Closed: Story = {};

/** `defaultExpandedKeys` on the group opens an item on load. It matches the item's `id`. */
export const OpenByDefault: Story = {
  args: { defaultExpandedKeys: ["shipping"] },
};

/** `allowsMultipleExpanded` lets several items stay open at once instead of closing the previous one. */
export const MultipleOpen: Story = {
  args: {
    allowsMultipleExpanded: true,
    defaultExpandedKeys: ["shipping", "returns"],
  },
};

/** `isDisabled` on the group. The items stay visible but cannot be opened. */
export const Disabled: Story = {
  args: { isDisabled: true },
};

/** Any content goes inside an item: a heading, paragraphs, a list. */
export const RichContent: Story = {
  render: (args) => (
    <div style={{ width: 480 }}>
      <Accordion {...args} defaultExpandedKeys={["returns"]}>
        <AccordionItem id="returns" title="Can I return an item?">
          <TextHeading>Free returns within 30 days</TextHeading>
          <Text>
            Start a return from your order page. We refund the original payment
            method once the item arrives back at our warehouse.
          </Text>
          <TextList>
            <TextListItem>Items must be unused and in their packaging</TextListItem>
            <TextListItem>Print the prepaid label from your order page</TextListItem>
            <TextListItem>Refunds take three to five working days</TextListItem>
          </TextList>
        </AccordionItem>
      </Accordion>
    </div>
  ),
};
