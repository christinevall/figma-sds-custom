import type { Meta, StoryObj } from "@storybook/react";
import { StatsCard } from "compositions";
import { IconActivity, IconClock, IconStar, IconUsers } from "icons";
import { Flex } from "layout";

/**
 * One number and what it means, centred, with an optional `icon` above. Use it in a row of
 * four for a dashboard summary or a "by the numbers" band on a landing page. The `stat` is a
 * string, so format it the way it should read ("12.4k", "98.2%"). For a number next to a
 * chart or a table use a Card with your own content.
 */
const meta: Meta<typeof StatsCard> = {
  component: StatsCard,
  title: "SDS Compositions/Cards/Stats Card",
  parameters: { layout: "centered" },
  args: {
    icon: <IconUsers size="40" />,
    stat: "12.4k",
    description: "Active users",
  },
  argTypes: {
    stat: { control: "text" },
    description: { control: "text" },
    icon: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof StatsCard>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** A stat with an icon above. Icons at `size="40"` sit well over the heading. */
export const Default: Story = {};

/** Without `icon` the number leads. Use it when four icons in a row would say nothing. */
export const WithoutIcon: Story = {
  render: (args) => <StatsCard {...args} icon={undefined} />,
};

/** Four stats in a `Flex type="quarter"`, the usual summary row. */
export const Row: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <Flex container wrap type="quarter" gap="400" alignSecondary="stretch">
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
      <StatsCard
        icon={<IconStar size="40" />}
        stat="4.8"
        description="Rating"
      />
    </Flex>
  ),
};
