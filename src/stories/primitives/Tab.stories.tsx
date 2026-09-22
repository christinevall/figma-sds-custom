import type { Meta, StoryObj } from "@storybook/react";
import { Tab, TabList, TabPanel, Tabs, Text } from "primitives";
import { useState } from "react";
import type { Key } from "react-aria-components";

/**
 * Tabs switch between sections of one page without leaving it: Overview, Activity, Members on a
 * project page. Each `Tab` in the `TabList` pairs with a `TabPanel` through a shared `id`; one
 * panel is visible at a time. Keep labels to one or two words. For moving between different pages
 * use Navigation; for showing everything at once with collapsible sections use Accordion.
 */
const meta: Meta<typeof Tabs> = {
  component: Tabs,
  title: "SDS Primitives/Tabs",
  parameters: { layout: "centered" },
  subcomponents: { TabList, Tab, TabPanel },
  args: {
    defaultSelectedKey: "overview",
    keyboardActivation: "automatic",
  },
  argTypes: {
    defaultSelectedKey: { control: "text" },
    keyboardActivation: { control: "select", options: ["automatic", "manual"] },
  },
};
export default meta;
type Story = StoryObj<typeof Tabs>;

/** Every prop as a control. Click a tab to switch panels. */
export const Playground: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Project sections">
        <Tab id="overview">Overview</Tab>
        <Tab id="activity">Activity</Tab>
        <Tab id="members">Members</Tab>
        <Tab id="billing">Billing</Tab>
        <Tab id="settings">Settings</Tab>
      </TabList>
      <TabPanel id="overview">
        <Text>Northlight has 12 open tasks and 3 members.</Text>
      </TabPanel>
      <TabPanel id="activity">
        <Text>Alex Rivera updated the roadmap 2 hours ago.</Text>
      </TabPanel>
      <TabPanel id="members">
        <Text>Alex Rivera, Sam Okafor and Jamie Lee have access.</Text>
      </TabPanel>
      <TabPanel id="billing">
        <Text>Team plan, billed monthly. Next invoice on 1 October.</Text>
      </TabPanel>
      <TabPanel id="settings">
        <Text>Project name, visibility and notifications.</Text>
      </TabPanel>
    </Tabs>
  ),
};

/** Uncontrolled: `defaultSelectedKey` picks the first open tab, the component keeps the state from there. */
export const Default: Story = {
  args: { defaultSelectedKey: "overview" },
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Project sections">
        <Tab id="overview">Overview</Tab>
        <Tab id="activity">Activity</Tab>
        <Tab id="members">Members</Tab>
      </TabList>
      <TabPanel id="overview">
        <Text>Northlight has 12 open tasks and 3 members.</Text>
      </TabPanel>
      <TabPanel id="activity">
        <Text>Alex Rivera updated the roadmap 2 hours ago.</Text>
      </TabPanel>
      <TabPanel id="members">
        <Text>Alex Rivera, Sam Okafor and Jamie Lee have access.</Text>
      </TabPanel>
    </Tabs>
  ),
};

/** Controlled: `selectedKey` and `onSelectionChange` keep the open tab in your own state, for example to sync it with the URL. */
export const Controlled: Story = {
  render: (args) => {
    const [selected, setSelected] = useState<Key>("activity");
    return (
      <Tabs {...args} selectedKey={selected} onSelectionChange={setSelected}>
        <TabList aria-label="Project sections">
          <Tab id="overview">Overview</Tab>
          <Tab id="activity">Activity</Tab>
          <Tab id="members">Members</Tab>
        </TabList>
        <TabPanel id="overview">
          <Text>Northlight has 12 open tasks and 3 members.</Text>
        </TabPanel>
        <TabPanel id="activity">
          <Text>Alex Rivera updated the roadmap 2 hours ago.</Text>
        </TabPanel>
        <TabPanel id="members">
          <Text>Alex Rivera, Sam Okafor and Jamie Lee have access.</Text>
        </TabPanel>
      </Tabs>
    );
  },
};

/** `disabledKeys` on `Tabs` blocks a tab: it cannot be clicked or reached with the keyboard. Known gap: tab.css has no disabled rule, so it looks like any other tab. */
export const DisabledTab: Story = {
  args: { disabledKeys: ["billing"] },
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Project sections">
        <Tab id="overview">Overview</Tab>
        <Tab id="activity">Activity</Tab>
        <Tab id="billing">Billing</Tab>
        <Tab id="settings">Settings</Tab>
      </TabList>
      <TabPanel id="overview">
        <Text>Northlight has 12 open tasks and 3 members.</Text>
      </TabPanel>
      <TabPanel id="activity">
        <Text>Alex Rivera updated the roadmap 2 hours ago.</Text>
      </TabPanel>
      <TabPanel id="billing">
        <Text>Billing is managed by the workspace owner.</Text>
      </TabPanel>
      <TabPanel id="settings">
        <Text>Project name, visibility and notifications.</Text>
      </TabPanel>
    </Tabs>
  ),
};

/** Seven tabs in one row. The list does not wrap or scroll, so keep the count and the labels short. */
export const ManyTabs: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabList aria-label="Project sections">
        <Tab id="overview">Overview</Tab>
        <Tab id="activity">Activity</Tab>
        <Tab id="members">Members</Tab>
        <Tab id="billing">Billing</Tab>
        <Tab id="settings">Settings</Tab>
        <Tab id="integrations">Integrations</Tab>
        <Tab id="reports">Reports</Tab>
      </TabList>
      <TabPanel id="overview">
        <Text>Northlight has 12 open tasks and 3 members.</Text>
      </TabPanel>
      <TabPanel id="activity">
        <Text>Alex Rivera updated the roadmap 2 hours ago.</Text>
      </TabPanel>
      <TabPanel id="members">
        <Text>Alex Rivera, Sam Okafor and Jamie Lee have access.</Text>
      </TabPanel>
      <TabPanel id="billing">
        <Text>Team plan, billed monthly. Next invoice on 1 October.</Text>
      </TabPanel>
      <TabPanel id="settings">
        <Text>Project name, visibility and notifications.</Text>
      </TabPanel>
      <TabPanel id="integrations">
        <Text>Connected: Orbit Analytics. Available: Lumen Studio.</Text>
      </TabPanel>
      <TabPanel id="reports">
        <Text>Weekly summary sent every Monday to the project owner.</Text>
      </TabPanel>
    </Tabs>
  ),
};
