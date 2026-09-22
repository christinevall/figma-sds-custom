import type { Meta, StoryObj } from "@storybook/react";
import { Panel, StatsCard } from "compositions";
import { IconActivity, IconClock, IconUsers } from "icons";

/**
 * A wrapping row of cards, centred and capped at the page width. It is a Flex with `container`
 * and `wrap` already on, so you only choose `type` (`third` for three across, `quarter` for
 * four) and `gap`. Use it for a row of stats, features or pricing tiers inside a Section. For
 * anything that should not wrap, or for a column, use Flex directly.
 */
const meta: Meta<typeof Panel> = {
  component: Panel,
  title: "SDS Compositions/Panel",
  parameters: { layout: "padded" },
  args: {
    alignPrimary: "start",
    alignSecondary: "start",
    direction: "row",
    gap: "400",
    type: "third",
    children: (
      <>
        <StatsCard
          icon={<IconUsers size="40" />}
          stat="12.4k"
          description="Active users"
        />
        <StatsCard
          icon={<IconActivity size="40" />}
          stat="98.2%"
          description="Uptime"
        />
        <StatsCard
          icon={<IconClock size="40" />}
          stat="3.1 min"
          description="Avg. response"
        />
      </>
    ),
  },
  argTypes: {
    alignPrimary: {
      control: "select",
      options: ["start", "end", "center", "stretch", "space-between"],
    },
    alignSecondary: {
      control: "select",
      options: ["start", "end", "center", "stretch", "space-between"],
    },
    direction: {
      control: "select",
      options: ["row", "row-reverse", "column", "column-reverse"],
    },
    gap: {
      control: "select",
      options: ["100", "200", "300", "400", "600", "800", "1200", "1600"],
    },
    type: { control: "select", options: ["quarter", "third", "half", "auto"] },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof Panel>;

/** Every prop as a control, with three stats cards inside. */
export const Playground: Story = {};

/** Three cards in a `type="third"` panel with the usual `gap="400"`. */
export const Default: Story = { args: { type: "third", gap: "400" } };

/** A wider `gap="800"`. The cards shrink to keep the row inside the page width. */
export const WithGap: Story = { args: { gap: "800" } };
