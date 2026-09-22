import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Flex } from "layout";
import { Avatar } from "primitives";

/**
 * An avatar shows who someone is: their photo, or their initials on a brand-coloured shape when
 * there is no photo. Use it next to a name, in a comment, in a member list. For an avatar people
 * can press use Avatar Button, for avatar plus name and description use Avatar Block, and for
 * several people in a row use Avatar Group.
 */
const meta: Meta<typeof Avatar> = {
  component: Avatar,
  title: "SDS Primitives/Avatars/Avatar",
  parameters: { layout: "centered" },
  args: {
    src: placeholder,
    initials: "AR",
    alt: "Alex Rivera",
    size: "medium",
    square: false,
  },
  argTypes: {
    src: { control: "text" },
    initials: { control: "text" },
    alt: { control: "text" },
    size: { control: "select", options: ["small", "medium", "large"] },
    square: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Avatar>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** With `src` the photo fills the shape. `alt` is the person's name. */
export const WithImage: Story = {
  args: { src: placeholder, alt: "Alex Rivera" },
};

/** Without `src`, `initials` show on a brand-coloured background. Two letters fit best. */
export const WithInitials: Story = {
  args: { src: null, initials: "AR", alt: "Alex Rivera" },
};

/** Three sizes. `medium` is the default; `small` fits lists and comments, `large` a profile header. */
export const Sizes: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <Avatar {...args} size="small" />
      <Avatar {...args} size="medium" />
      <Avatar {...args} size="large" />
    </Flex>
  ),
};

/** `square` gives rounded corners instead of a circle, for teams and workspaces rather than people. */
export const Square: Story = {
  args: { square: true },
};

/** Image and initials, circle and square, in every size. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {[
        { src: placeholder, square: false },
        { src: null, square: false },
        { src: placeholder, square: true },
        { src: null, square: true },
      ].map(({ src, square }) => (
        <Flex
          key={`${src ? "image" : "initials"}-${square ? "square" : "circle"}`}
          gap="300"
          alignSecondary="center"
        >
          {(["small", "medium", "large"] as const).map((size) => (
            <Avatar
              key={size}
              src={src}
              initials="AR"
              alt="Alex Rivera"
              square={square}
              size={size}
            />
          ))}
        </Flex>
      ))}
    </Flex>
  ),
};
