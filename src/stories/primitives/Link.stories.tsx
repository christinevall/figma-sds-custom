import type { Meta, StoryObj } from "@storybook/react";
import { Link, Text } from "primitives";

/**
 * A link takes people somewhere else: another page, a document, an external site. Use it for
 * navigation only; for an action on the current screen use Button. Link is a plain anchor with
 * no text styling of its own. Inside running text use `TextLink` from the Text family, which is
 * the same link with body-text styling.
 */
const meta: Meta<typeof Link> = {
  component: Link,
  title: "SDS Primitives/Link",
  parameters: { layout: "centered" },
  args: {
    href: "https://example.com/orders/4821",
    children: "View order #4821",
  },
  argTypes: {
    href: { control: "text" },
    children: { control: "text" },
    target: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof Link>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** A link on its own. `href` is required. */
export const Default: Story = {
  args: { href: "https://example.com/orders/4821", children: "View order #4821" },
};

/** A link inside a Text paragraph. For body-text styling use TextLink instead. */
export const InText: Story = {
  render: () => (
    <Text>
      Your order has shipped. Track it on the{" "}
      <Link href="https://example.com/orders/4821">order page</Link> or
      contact support if it has not arrived within five days.
    </Text>
  ),
};

/** Opens in a new tab. `target="_blank"` with `rel="noreferrer"` so the new page cannot reach this one. */
export const External: Story = {
  args: {
    href: "https://example.com/help",
    target: "_blank",
    rel: "noreferrer",
    children: "Help centre",
  },
};
