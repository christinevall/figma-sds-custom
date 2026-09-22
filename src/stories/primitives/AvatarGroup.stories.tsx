import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Flex } from "layout";
import { Avatar, AvatarGroup, TextSmall } from "primitives";

/**
 * A row of avatars for several people at once: the members of a project, who is in a call, who
 * has read a message. `max` limits how many show before a "+N" count takes over. `spacing` sets
 * the gap between them; the `negative` values make them overlap. For one person use Avatar; for
 * name and details next to an avatar use Avatar Block.
 */
const meta: Meta<typeof AvatarGroup> = {
  component: AvatarGroup,
  title: "SDS Primitives/Avatars/Avatar Group",
  parameters: { layout: "centered" },
  args: {
    max: 3,
    spacing: "200",
  },
  argTypes: {
    max: { control: "number" },
    spacing: {
      control: "select",
      options: [
        "100",
        "200",
        "300",
        "negative-100",
        "negative-200",
        "negative-300",
      ],
    },
  },
  render: (args) => (
    <AvatarGroup {...args}>
      <Avatar src={placeholder} alt="Alex Rivera" />
      <Avatar initials="SO" alt="Sam Okafor" />
      <Avatar src={placeholder} alt="Jamie Lee" />
    </AvatarGroup>
  ),
};
export default meta;
type Story = StoryObj<typeof AvatarGroup>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** Three people, the default `max` of 3 and `spacing` of 200. */
export const Default: Story = {
  args: { max: 3, spacing: "200" },
};

/** Six people with `max` 3: the first three show, the rest become "+3". */
export const Overflow: Story = {
  render: (args) => (
    <AvatarGroup {...args} max={3}>
      <Avatar src={placeholder} alt="Alex Rivera" />
      <Avatar initials="SO" alt="Sam Okafor" />
      <Avatar src={placeholder} alt="Jamie Lee" />
      <Avatar initials="PN" alt="Priya Nair" />
      <Avatar src={placeholder} alt="Tomás Ferreira" />
      <Avatar initials="MT" alt="Mei Tanaka" />
    </AvatarGroup>
  ),
};

/** `max` larger than the number of people: everyone shows, no count. */
export const NoOverflow: Story = {
  args: { max: 5 },
};

/** All six spacings. Positive values leave a gap, `negative` values overlap the avatars. */
export const Spacing: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(
        [
          "100",
          "200",
          "300",
          "negative-100",
          "negative-200",
          "negative-300",
        ] as const
      ).map((spacing) => (
        <Flex key={spacing} gap="300" alignSecondary="center">
          <AvatarGroup spacing={spacing} max={4}>
            <Avatar src={placeholder} alt="Alex Rivera" />
            <Avatar initials="SO" alt="Sam Okafor" />
            <Avatar src={placeholder} alt="Jamie Lee" />
            <Avatar initials="PN" alt="Priya Nair" />
          </AvatarGroup>
          <TextSmall>{spacing}</TextSmall>
        </Flex>
      ))}
    </Flex>
  ),
};

/** Every spacing, without and with overflow, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(
        [
          "100",
          "200",
          "300",
          "negative-100",
          "negative-200",
          "negative-300",
        ] as const
      ).map((spacing) => (
        <Flex key={spacing} gap="600" alignSecondary="center">
          <AvatarGroup spacing={spacing} max={3}>
            <Avatar src={placeholder} alt="Alex Rivera" />
            <Avatar initials="SO" alt="Sam Okafor" />
            <Avatar src={placeholder} alt="Jamie Lee" />
          </AvatarGroup>
          <AvatarGroup spacing={spacing} max={3}>
            <Avatar src={placeholder} alt="Alex Rivera" />
            <Avatar initials="SO" alt="Sam Okafor" />
            <Avatar src={placeholder} alt="Jamie Lee" />
            <Avatar initials="PN" alt="Priya Nair" />
            <Avatar src={placeholder} alt="Tomás Ferreira" />
          </AvatarGroup>
          <TextSmall>{spacing}</TextSmall>
        </Flex>
      ))}
    </Flex>
  ),
};
