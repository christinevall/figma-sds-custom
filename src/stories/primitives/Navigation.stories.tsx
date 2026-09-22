import type { Meta, StoryObj } from "@storybook/react";
import {
  IconCreditCard,
  IconFolder,
  IconHome,
  IconSettings,
  IconUsers,
} from "icons";
import { Navigation, NavigationButton, NavigationPill } from "primitives";
import { useState } from "react";

/**
 * Navigation holds the links that move between the main areas of a product: a header bar, a
 * sidebar, a bottom bar on mobile. `direction="row"` lays items out side by side, `column` stacks
 * them. Two item styles: `NavigationPill` is a compact text chip for headers, `NavigationButton`
 * pairs an icon with a label for sidebars and bottom bars. For switching content inside one page
 * use Tabs; for a list of actions use Menu.
 */
const meta: Meta<typeof Navigation> = {
  component: Navigation,
  title: "SDS Primitives/Navigation",
  parameters: { layout: "centered" },
  subcomponents: { NavigationPill, NavigationButton },
  args: {
    direction: "row",
  },
  argTypes: {
    direction: { control: "select", options: ["row", "column"] },
  },
};
export default meta;
type Story = StoryObj<typeof Navigation>;

/** Every prop as a control. Click a pill to select it. */
export const Playground: Story = {
  render: (args) => {
    const [selected, setSelected] = useState("Home");
    return (
      <Navigation {...args}>
        {["Home", "Projects", "Team", "Billing", "Settings"].map((page) => (
          <NavigationPill
            key={page}
            isSelected={selected === page}
            onPress={() => setSelected(page)}
          >
            {page}
          </NavigationPill>
        ))}
      </Navigation>
    );
  },
};

/** Text pills in a row, the usual header navigation. `isSelected` marks the current page. */
export const Pills: Story = {
  args: { direction: "row" },
  render: (args) => {
    const [selected, setSelected] = useState("Projects");
    return (
      <Navigation {...args}>
        {["Home", "Projects", "Team", "Billing", "Settings"].map((page) => (
          <NavigationPill
            key={page}
            isSelected={selected === page}
            onPress={() => setSelected(page)}
          >
            {page}
          </NavigationPill>
        ))}
      </Navigation>
    );
  },
};

/** The same pills stacked with `direction="column"`, for a narrow sidebar. */
export const PillsColumn: Story = {
  args: { direction: "column" },
  render: (args) => {
    const [selected, setSelected] = useState("Projects");
    return (
      <Navigation {...args}>
        {["Home", "Projects", "Team", "Billing", "Settings"].map((page) => (
          <NavigationPill
            key={page}
            isSelected={selected === page}
            onPress={() => setSelected(page)}
          >
            {page}
          </NavigationPill>
        ))}
      </Navigation>
    );
  },
};

/** `NavigationButton` with an `icon`. Its own `direction` defaults to `column`: icon above the label, as in a mobile bottom bar. */
export const Buttons: Story = {
  render: (args) => {
    const [selected, setSelected] = useState("Home");
    return (
      <Navigation {...args}>
        {[
          { label: "Home", icon: <IconHome size="24" /> },
          { label: "Projects", icon: <IconFolder size="24" /> },
          { label: "Team", icon: <IconUsers size="24" /> },
          { label: "Billing", icon: <IconCreditCard size="24" /> },
          { label: "Settings", icon: <IconSettings size="24" /> },
        ].map((page) => (
          <NavigationButton
            key={page.label}
            icon={page.icon}
            isSelected={selected === page.label}
            onPress={() => setSelected(page.label)}
          >
            {page.label}
          </NavigationButton>
        ))}
      </Navigation>
    );
  },
};

/** `NavigationButton direction="row"` puts the icon next to the label. Combined with a `column` Navigation this is a sidebar. */
export const ButtonsRow: Story = {
  args: { direction: "column" },
  render: (args) => {
    const [selected, setSelected] = useState("Home");
    return (
      <Navigation {...args}>
        {[
          { label: "Home", icon: <IconHome /> },
          { label: "Projects", icon: <IconFolder /> },
          { label: "Team", icon: <IconUsers /> },
          { label: "Billing", icon: <IconCreditCard /> },
          { label: "Settings", icon: <IconSettings /> },
        ].map((page) => (
          <NavigationButton
            key={page.label}
            direction="row"
            icon={page.icon}
            isSelected={selected === page.label}
            onPress={() => setSelected(page.label)}
          >
            {page.label}
          </NavigationButton>
        ))}
      </Navigation>
    );
  },
};

/** `size="small"` uses the small strong body font. Fits tight bottom bars. */
export const ButtonsSmall: Story = {
  render: (args) => {
    const [selected, setSelected] = useState("Home");
    return (
      <Navigation {...args}>
        {[
          { label: "Home", icon: <IconHome /> },
          { label: "Projects", icon: <IconFolder /> },
          { label: "Team", icon: <IconUsers /> },
          { label: "Billing", icon: <IconCreditCard /> },
          { label: "Settings", icon: <IconSettings /> },
        ].map((page) => (
          <NavigationButton
            key={page.label}
            size="small"
            icon={page.icon}
            isSelected={selected === page.label}
            onPress={() => setSelected(page.label)}
          >
            {page.label}
          </NavigationButton>
        ))}
      </Navigation>
    );
  },
};

/** `NavigationButton` without `icon`: a plain label in the secondary text color, brand color when selected. */
export const ButtonsWithoutIcon: Story = {
  render: (args) => {
    const [selected, setSelected] = useState("Home");
    return (
      <Navigation {...args}>
        {["Home", "Projects", "Team", "Billing", "Settings"].map((page) => (
          <NavigationButton
            key={page}
            isSelected={selected === page}
            onPress={() => setSelected(page)}
          >
            {page}
          </NavigationButton>
        ))}
      </Navigation>
    );
  },
};

/** With `href`, each pill renders as a link. Set `isSelected` on the item that matches the current URL. */
export const AsLinks: Story = {
  render: (args) => (
    <Navigation {...args}>
      <NavigationPill href="https://example.com/" isSelected>
        Home
      </NavigationPill>
      <NavigationPill href="https://example.com/projects">
        Projects
      </NavigationPill>
      <NavigationPill href="https://example.com/team">Team</NavigationPill>
      <NavigationPill href="https://example.com/billing">
        Billing
      </NavigationPill>
      <NavigationPill href="https://example.com/settings">
        Settings
      </NavigationPill>
    </Navigation>
  ),
};
