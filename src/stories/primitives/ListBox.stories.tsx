import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Description, Label, ListBox, ListBoxItem } from "primitives";

/**
 * A list of options people move through with the arrow keys and pick with a click or Enter.
 * `selectionMode` decides whether none, one or several can be selected; `layout="grid"` and
 * `orientation="horizontal"` change how the items are arranged. Every `ListBoxItem` needs an
 * `id`, and the list an `aria-label`. For a list that opens from a field use Select; for a list
 * of actions use Menu.
 */
const meta: Meta<typeof ListBox> = {
  component: ListBox,
  subcomponents: { ListBoxItem },
  title: "SDS Primitives/ListBox",
  parameters: { layout: "centered" },
  args: {
    "aria-label": "Team members",
    layout: "stack",
    orientation: "vertical",
    selectionMode: "none",
  },
  argTypes: {
    layout: { control: "select", options: ["stack", "grid"] },
    orientation: { control: "select", options: ["vertical", "horizontal"] },
    selectionMode: {
      control: "select",
      options: ["none", "single", "multiple"],
    },
  },
  render: (args) => (
    <ListBox {...args}>
      <ListBoxItem id="alex">Alex Rivera</ListBoxItem>
      <ListBoxItem id="sam">Sam Okafor</ListBoxItem>
      <ListBoxItem id="jamie">Jamie Lee</ListBoxItem>
      <ListBoxItem id="priya">Priya Nair</ListBoxItem>
      <ListBoxItem id="tomas">Tomás Ferreira</ListBoxItem>
    </ListBox>
  ),
};
export default meta;
type Story = StoryObj<typeof ListBox>;

/** Every prop as a control. Use the arrow keys to move through the list. */
export const Playground: Story = {};

/** A plain list, nothing selectable. */
export const Default: Story = {
  args: { selectionMode: "none" },
};

/** `selectionMode="single"` with `defaultSelectedKeys` picking one item on load. */
export const SingleSelection: Story = {
  args: { selectionMode: "single", defaultSelectedKeys: ["alex"] },
};

/** `selectionMode="multiple"`: any number of items can be selected. */
export const MultipleSelection: Story = {
  args: { selectionMode: "multiple", defaultSelectedKeys: ["alex", "jamie"] },
};

/** `disabledKeys` on the list. Those items stay visible but cannot be focused or selected. */
export const DisabledItems: Story = {
  args: { selectionMode: "single", disabledKeys: ["sam", "tomas"] },
};

/** Items with a `Label`, a `Description` and an image in the `image` slot. `textValue` gives the item a name for typeahead. */
export const WithDescriptions: Story = {
  render: (args) => (
    <ListBox {...args} aria-label="Assign to" selectionMode="single">
      <ListBoxItem id="alex" textValue="Alex Rivera">
        <img slot="image" src={placeholder} alt="" width="32" height="32" />
        <Label>Alex Rivera</Label>
        <Description>Product designer</Description>
      </ListBoxItem>
      <ListBoxItem id="sam" textValue="Sam Okafor">
        <img slot="image" src={placeholder} alt="" width="32" height="32" />
        <Label>Sam Okafor</Label>
        <Description>Engineer</Description>
      </ListBoxItem>
      <ListBoxItem id="jamie" textValue="Jamie Lee">
        <img slot="image" src={placeholder} alt="" width="32" height="32" />
        <Label>Jamie Lee</Label>
        <Description>Content</Description>
      </ListBoxItem>
    </ListBox>
  ),
};

/** `orientation="horizontal"`: items in a row, left and right arrow keys move between them. */
export const Horizontal: Story = {
  args: { orientation: "horizontal" },
};

/** `layout="grid"`: items in columns, all four arrow keys move between them. */
export const Grid: Story = {
  args: { layout: "grid" },
};
