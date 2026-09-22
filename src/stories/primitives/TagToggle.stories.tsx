import type { Meta, StoryObj } from "@storybook/react";
import { IconPercent, IconStar, IconTag } from "icons";
import {
  Label,
  TagToggle,
  TagToggleGroup,
  TagToggleList,
} from "primitives";

/**
 * A set of tags that switch on and off, for filters and quick choices: show only what is in
 * stock, on sale, new. `selectionMode` on the group decides whether one or several can be on at
 * once. The group holds a Label and a `TagToggleList`; each `TagToggle` needs an `id`. For a
 * label that only classifies use Tag; for one on/off setting use Switch or Checkbox.
 */
const meta: Meta<typeof TagToggleGroup> = {
  component: TagToggleGroup,
  subcomponents: { TagToggleList, TagToggle },
  title: "SDS Primitives/Tags/Tag Toggle",
  parameters: { layout: "centered" },
  args: {
    selectionMode: "single",
    defaultSelectedKeys: ["in-stock"],
  },
  argTypes: {
    selectionMode: {
      control: "select",
      options: ["single", "multiple", "none"],
    },
  },
  render: (args) => (
    <TagToggleGroup {...args}>
      <Label>Show</Label>
      <TagToggleList>
        <TagToggle id="in-stock">In stock</TagToggle>
        <TagToggle id="on-sale">On sale</TagToggle>
        <TagToggle id="new">New</TagToggle>
        <TagToggle id="free-shipping">Free shipping</TagToggle>
      </TagToggleList>
    </TagToggleGroup>
  ),
};
export default meta;
type Story = StoryObj<typeof TagToggleGroup>;

/** Every prop as a control. Click the tags to switch them. */
export const Playground: Story = {};

/** `selectionMode="single"`: one tag on at a time, like radio buttons. */
export const SingleSelection: Story = {
  args: { selectionMode: "single", defaultSelectedKeys: ["in-stock"] },
};

/** `selectionMode="multiple"`: any number on at once, like checkboxes. */
export const MultipleSelection: Story = {
  args: { selectionMode: "multiple", defaultSelectedKeys: ["in-stock", "new"] },
};

/** `iconStart` on a tag puts an icon before its label. */
export const WithIcons: Story = {
  render: (args) => (
    <TagToggleGroup {...args}>
      <Label>Show</Label>
      <TagToggleList>
        <TagToggle id="in-stock" iconStart={<IconTag />}>
          In stock
        </TagToggle>
        <TagToggle id="on-sale" iconStart={<IconPercent />}>
          On sale
        </TagToggle>
        <TagToggle id="new" iconStart={<IconStar />}>
          New
        </TagToggle>
      </TagToggleList>
    </TagToggleGroup>
  ),
};

/** `disabledKeys` on the group. Those tags stay visible but cannot be switched. */
export const DisabledItems: Story = {
  args: { disabledKeys: ["on-sale", "free-shipping"] },
};

/** `selectionMode="none"`: the tags are plain labels in a group and do not switch. */
export const NoSelection: Story = {
  args: { selectionMode: "none" },
};
