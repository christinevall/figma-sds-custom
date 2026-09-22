import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Avatar, AvatarBlock, AvatarButton } from "primitives";

/**
 * An avatar with a name and an optional line of detail next to it: an email, a role, a date.
 * Use it in comments, member lists and account menus. The avatar is the child: an Avatar, or an
 * Avatar Button when it should open something. For the avatar alone use Avatar; for several
 * people in a row use Avatar Group.
 */
const meta: Meta<typeof AvatarBlock> = {
  component: AvatarBlock,
  title: "SDS Primitives/Avatars/Avatar Block",
  parameters: { layout: "centered" },
  args: {
    title: "Alex Rivera",
    description: "alex@example.com",
    children: <Avatar src={placeholder} alt="" />,
  },
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof AvatarBlock>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** `title` is the name, `description` a second line: email, role or time. */
export const WithDescription: Story = {
  args: { title: "Alex Rivera", description: "Product designer" },
};

/** Only the name. Leave `description` out when there is nothing useful to add. */
export const WithoutDescription: Story = {
  render: () => (
    <AvatarBlock title="Sam Okafor">
      <Avatar src={placeholder} alt="" />
    </AvatarBlock>
  ),
};

/** The child avatar shows initials when there is no photo. */
export const WithInitials: Story = {
  render: () => (
    <AvatarBlock title="Priya Nair" description="priya@example.com">
      <Avatar initials="PN" alt="" />
    </AvatarBlock>
  ),
};

/** An Avatar Button as the child, so the picture opens the person's profile. */
export const WithAvatarButton: Story = {
  render: () => (
    <AvatarBlock title="Jamie Lee" description="jamie@example.com">
      <AvatarButton
        src={placeholder}
        alt="Jamie Lee"
        href="https://example.com/people/jamie-lee"
      />
    </AvatarBlock>
  ),
};
