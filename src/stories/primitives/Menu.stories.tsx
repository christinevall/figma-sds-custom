import type { Meta, StoryObj } from "@storybook/react";
import { IconMoreHorizontal } from "icons";
import { Flex } from "layout";
import {
  Menu,
  MenuButton,
  MenuDescription,
  MenuItem,
  MenuLabel,
  MenuPopover,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "primitives";
import { useState } from "react";
import type { Selection } from "react-aria-components";

/**
 * A menu lists actions behind one button: rename, duplicate, archive, delete. Use it when a row or
 * a header would otherwise need three or more buttons. `MenuButton` bundles trigger, popover and
 * menu; use `MenuTrigger` + `MenuPopover` + `Menu` to compose them yourself. For picking one value
 * in a form use Select; for switching between views on a page use Tabs or Navigation.
 */
const meta: Meta<typeof MenuButton> = {
  component: MenuButton,
  title: "SDS Primitives/Menu",
  parameters: { layout: "centered" },
  subcomponents: {
    Menu,
    MenuTrigger,
    MenuPopover,
    MenuItem,
    MenuSeparator,
    MenuLabel,
    MenuDescription,
    MenuShortcut,
  },
  args: {
    label: "Actions",
    variant: "primary",
    placement: "bottom left",
  },
  argTypes: {
    label: { control: "text" },
    variant: { control: "select", options: ["primary", "neutral", "subtle"] },
    placement: {
      control: "select",
      options: [
        "bottom left",
        "bottom right",
        "top left",
        "top right",
        "left",
        "right",
      ],
    },
  },
};
export default meta;
type Story = StoryObj<typeof MenuButton>;

/** Every prop as a control. Click the button to open the menu. */
export const Playground: Story = {
  render: (args) => (
    <MenuButton {...args}>
      <MenuItem>Rename</MenuItem>
      <MenuItem>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem>Archive</MenuItem>
      <MenuItem>Delete</MenuItem>
    </MenuButton>
  ),
};

/** With `icon`, the trigger is an Icon Button; `label` becomes its accessible name. The usual "more" button in a table row or card. */
export const WithIconTrigger: Story = {
  render: (args) => (
    <MenuButton
      {...args}
      icon={<IconMoreHorizontal />}
      label="More actions"
      variant="subtle"
    >
      <MenuItem>Rename</MenuItem>
      <MenuItem>Duplicate</MenuItem>
      <MenuSeparator />
      <MenuItem>Delete</MenuItem>
    </MenuButton>
  ),
};

/** `variant` styles the trigger button like Button: `primary`, `neutral` or `subtle`. */
export const TriggerVariants: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <MenuButton {...args} label="Primary" variant="primary">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
      </MenuButton>
      <MenuButton {...args} label="Neutral" variant="neutral">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
      </MenuButton>
      <MenuButton {...args} label="Subtle" variant="subtle">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
      </MenuButton>
    </Flex>
  ),
};

/** `placement` sets where the menu opens relative to the button. It flips automatically when there is no room. */
export const Placements: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center" wrap>
      <MenuButton {...args} label="Bottom left" placement="bottom left">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
      </MenuButton>
      <MenuButton {...args} label="Bottom right" placement="bottom right">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
      </MenuButton>
      <MenuButton {...args} label="Top left" placement="top left">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
      </MenuButton>
      <MenuButton {...args} label="Right" placement="right">
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
      </MenuButton>
    </Flex>
  ),
};

/** `MenuLabel`, `MenuDescription` and `MenuShortcut` inside an item: a second line explains the action, the shortcut sits on the right. */
export const WithShortcutsAndDescriptions: Story = {
  render: (args) => (
    <MenuButton {...args} label="Project">
      <MenuItem>
        <MenuLabel>Save</MenuLabel>
        <MenuShortcut>⌘S</MenuShortcut>
      </MenuItem>
      <MenuItem>
        <MenuLabel>Duplicate</MenuLabel>
        <MenuShortcut>⌘D</MenuShortcut>
      </MenuItem>
      <MenuSeparator />
      <MenuItem>
        <MenuLabel>Archive</MenuLabel>
        <MenuDescription>Hides the project from the list</MenuDescription>
      </MenuItem>
      <MenuItem>
        <MenuLabel>Delete</MenuLabel>
        <MenuDescription>Removes the project for everyone</MenuDescription>
        <MenuShortcut>⌘⌫</MenuShortcut>
      </MenuItem>
    </MenuButton>
  ),
};

/** `isDisabled` on an item keeps it visible but not selectable. Use it when the action exists but is not available right now. */
export const DisabledItems: Story = {
  render: (args) => (
    <MenuButton {...args} label="Order #4821">
      <MenuItem>View order</MenuItem>
      <MenuItem isDisabled>Edit order</MenuItem>
      <MenuSeparator />
      <MenuItem isDisabled>Refund</MenuItem>
      <MenuItem>Cancel order</MenuItem>
    </MenuButton>
  ),
};

/** `selectionMode="single"` turns the menu into a chooser: one item is checked, `selectedKeys` and `onSelectionChange` keep it in your state. Items need an `id`. */
export const SingleSelection: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Selection>(new Set(["list"]));
    return (
      <MenuButton
        {...args}
        label="View"
        variant="neutral"
        selectionMode="single"
        selectedKeys={selected}
        onSelectionChange={setSelected}
      >
        <MenuItem id="list">List</MenuItem>
        <MenuItem id="board">Board</MenuItem>
        <MenuItem id="calendar">Calendar</MenuItem>
      </MenuButton>
    );
  },
};

/** With `href`, an item navigates instead of running an action. Mix links and actions freely. */
export const Links: Story = {
  render: (args) => (
    <MenuButton {...args} label="Help" variant="neutral">
      <MenuItem href="https://example.com/docs">Documentation</MenuItem>
      <MenuItem href="https://example.com/changelog">What's new</MenuItem>
      <MenuSeparator />
      <MenuItem>Contact support</MenuItem>
    </MenuButton>
  ),
};
