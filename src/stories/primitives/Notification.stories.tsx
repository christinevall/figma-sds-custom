import type { Meta, StoryObj } from "@storybook/react";
import { IconAlertTriangle, IconInfo } from "icons";
import { Flex } from "layout";
import {
  Button,
  ButtonDanger,
  Notification,
  Text,
  TextStrong,
} from "primitives";

/**
 * A notification is a short message placed in the page: a saved confirmation, a hint, a warning
 * about a failed payment. `message` is the neutral default, `alert` uses the danger colors for
 * something that needs attention. Children can be a sentence or a title, a line of text and a
 * small button. For a message that must be answered before continuing use Dialog; for a hint on
 * hover use Tooltip.
 */
const meta: Meta<typeof Notification> = {
  component: Notification,
  title: "SDS Primitives/Notification",
  parameters: { layout: "centered" },
  args: {
    children: "Your changes were saved.",
    variant: "message",
    isDismissible: false,
  },
  argTypes: {
    variant: { control: "select", options: ["message", "alert"] },
    isDismissible: { control: "boolean" },
    children: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof Notification>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** The default, neutral style for confirmations and hints. */
export const Message: Story = {
  args: { variant: "message", children: "Your changes were saved." },
};

/** `variant="alert"` for something that needs attention, for example a failed payment. */
export const Alert: Story = {
  args: {
    variant: "alert",
    children: "Payment failed. Update your card to keep your plan.",
  },
};

/** `icon` places an icon at the start. Any icon from `icons`; Info suits a message, Alert Triangle an alert. */
export const WithIcon: Story = {
  render: (args) => (
    <Flex direction="column" gap="400">
      <Notification {...args} variant="message" icon={<IconInfo size="20" />}>
        Your changes were saved.
      </Notification>
      <Notification
        {...args}
        variant="alert"
        icon={<IconAlertTriangle size="20" />}
      >
        Payment failed. Update your card to keep your plan.
      </Notification>
    </Flex>
  ),
};

/** `isDismissible` adds a close button in the corner. Known gap: the component has no dismiss handler yet (a TODO in the source), so clicking it does nothing; hide the notification from your own state. */
export const Dismissible: Story = {
  args: { isDismissible: true, children: "Your changes were saved." },
};

/** Title, text and a small button as children: a `Button` in a message, a `ButtonDanger` in an alert. */
export const WithActions: Story = {
  render: (args) => (
    <Flex direction="column" gap="400">
      <Notification {...args} variant="message" icon={<IconInfo size="20" />}>
        <TextStrong>Invitation sent</TextStrong>
        <Text>Sam Okafor will get an email with a link to join Northlight.</Text>
        <Button size="small">Undo</Button>
      </Notification>
      <Notification
        {...args}
        variant="alert"
        icon={<IconAlertTriangle size="20" />}
      >
        <TextStrong>Payment failed</TextStrong>
        <Text>We could not charge the card ending in 4821.</Text>
        <ButtonDanger size="small">Update card</ButtonDanger>
      </Notification>
    </Flex>
  ),
};

/** Both variants, plain, with icon and dismissible, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      {(["message", "alert"] as const).map((variant) => (
        <Flex key={variant} direction="column" gap="400">
          <Notification variant={variant}>
            {variant === "message"
              ? "Your changes were saved."
              : "Payment failed. Update your card to keep your plan."}
          </Notification>
          <Notification
            variant={variant}
            icon={
              variant === "message" ? (
                <IconInfo size="20" />
              ) : (
                <IconAlertTriangle size="20" />
              )
            }
          >
            {variant === "message"
              ? "Your changes were saved."
              : "Payment failed. Update your card to keep your plan."}
          </Notification>
          <Notification variant={variant} isDismissible>
            {variant === "message"
              ? "Your changes were saved."
              : "Payment failed. Update your card to keep your plan."}
          </Notification>
        </Flex>
      ))}
    </Flex>
  ),
};
