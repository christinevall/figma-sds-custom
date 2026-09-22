import type { Meta, StoryObj } from "@storybook/react";
import { Section } from "layout";
import { Logo } from "primitives";

/**
 * The company mark, used once in the header and once in the footer. With `href` it is a link
 * back to the start page, with `onPress` a button; it has no text and announces itself as
 * "Company logo". On a Section with `variant="brand"` it switches to the on-brand colour by
 * itself. For a product name written out use Text, not Logo.
 */
const meta: Meta<typeof Logo> = {
  component: Logo,
  title: "SDS Primitives/Logo",
  parameters: { layout: "centered" },
  argTypes: {
    href: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof Logo>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** The mark on its own. Without `href` or `onPress` it renders as a button that does nothing. */
export const Default: Story = {};

/** With `href` the logo is a link, usually back to the start page. */
export const AsLink: Story = {
  args: { href: "https://example.com" },
};

/** Inside a brand Section the logo takes the on-brand icon colour. No prop needed. */
export const OnBrand: Story = {
  render: (args) => (
    <Section variant="brand">
      <Logo {...args} />
    </Section>
  ),
};
