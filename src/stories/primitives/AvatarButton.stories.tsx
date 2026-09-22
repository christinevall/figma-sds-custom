import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Flex } from "layout";
import { AvatarButton } from "primitives";

/**
 * An avatar people can press: to open a profile, an account menu or a member page. It looks like
 * Avatar and takes the same `src`, `initials`, `size` and `square` props, plus `onPress` or
 * `href`. For an avatar that only shows who someone is use Avatar; for a text menu trigger use
 * Button.
 */
const meta: Meta<typeof AvatarButton> = {
  component: AvatarButton,
  title: "SDS Primitives/Avatars/Avatar Button",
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
    href: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof AvatarButton>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** With `src` the photo fills the shape. `alt` names the person for screen readers. */
export const WithImage: Story = {
  args: { src: placeholder, alt: "Alex Rivera" },
};

/** Without `src`, `initials` show on a brand-coloured background. */
export const WithInitials: Story = {
  args: { src: null, initials: "AR", alt: "Alex Rivera" },
};

/** Three sizes. `medium` is the default. */
export const Sizes: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <AvatarButton {...args} size="small" />
      <AvatarButton {...args} size="medium" />
      <AvatarButton {...args} size="large" />
    </Flex>
  ),
};

/** With `href` the same component renders as a link, for example to the person's profile. */
export const AsLink: Story = {
  args: { href: "https://example.com/people/alex-rivera" },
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
            <AvatarButton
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
