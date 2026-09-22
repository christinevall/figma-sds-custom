import type { Meta, StoryObj } from "@storybook/react";
import {
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconArrowUp,
} from "icons";
import { Flex } from "layout";
import {
  Button,
  DialogTrigger,
  IconButton,
  TextSmall,
  TextStrong,
  Tooltip,
  TooltipOverlayArrow,
} from "primitives";

/**
 * A tooltip is a small pop-up with a short explanation, attached to the control that opened it.
 * Use it for a hint that does not fit next to the control, for example what an icon button does.
 * It opens on press, not on hover: wrap the control and the Tooltip in a `DialogTrigger`. For
 * content people must read or act on use Dialog; for a note that is always visible use
 * Description.
 */
const meta: Meta<typeof Tooltip> = {
  component: Tooltip,
  subcomponents: { TooltipOverlayArrow },
  title: "SDS Primitives/Tooltip",
  parameters: { layout: "centered" },
  args: {
    placement: "top",
    offset: 16,
    children: "Saved to your drafts",
  },
  argTypes: {
    placement: {
      control: "select",
      options: ["top", "bottom", "left", "right"],
    },
    offset: { control: "number" },
    children: { control: "text" },
  },
  render: (args) => (
    <DialogTrigger>
      <Button variant="neutral">Show tooltip</Button>
      <Tooltip {...args}>{args.children}</Tooltip>
    </DialogTrigger>
  ),
};
export default meta;
type Story = StoryObj<typeof Tooltip>;

/** Every prop as a control. Press the button to open the tooltip. */
export const Playground: Story = {};

/** Above the control, the default. */
export const Top: Story = { args: { placement: "top" } };

/** Below the control. Use it when the control sits near the top of the screen. */
export const Bottom: Story = { args: { placement: "bottom" } };

/** To the left of the control. */
export const Left: Story = { args: { placement: "left" } };

/** To the right of the control. */
export const Right: Story = { args: { placement: "right" } };

/** A bold title line and a small line of detail. The content is any Text component. */
export const WithTitle: Story = {
  render: (args) => (
    <DialogTrigger>
      <Button variant="neutral">Show tooltip</Button>
      <Tooltip {...args}>
        <TextStrong>Draft saved</TextStrong>
        <TextSmall>Your changes are kept until you publish.</TextSmall>
      </Tooltip>
    </DialogTrigger>
  ),
};

/** The four placements side by side. Press each icon button to open its tooltip. */
export const AllPlacements: Story = {
  render: () => (
    <Flex gap="300" alignSecondary="center">
      <DialogTrigger>
        <IconButton aria-label="Top" variant="neutral">
          <IconArrowUp />
        </IconButton>
        <Tooltip placement="top">Opens above</Tooltip>
      </DialogTrigger>
      <DialogTrigger>
        <IconButton aria-label="Bottom" variant="neutral">
          <IconArrowDown />
        </IconButton>
        <Tooltip placement="bottom">Opens below</Tooltip>
      </DialogTrigger>
      <DialogTrigger>
        <IconButton aria-label="Left" variant="neutral">
          <IconArrowLeft />
        </IconButton>
        <Tooltip placement="left">Opens to the left</Tooltip>
      </DialogTrigger>
      <DialogTrigger>
        <IconButton aria-label="Right" variant="neutral">
          <IconArrowRight />
        </IconButton>
        <Tooltip placement="right">Opens to the right</Tooltip>
      </DialogTrigger>
    </Flex>
  ),
};
