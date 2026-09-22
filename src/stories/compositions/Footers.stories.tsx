import type { Meta, StoryObj } from "@storybook/react";
import { Footer, SocialButtons } from "compositions";

/**
 * The site footer: logo and site links on the left, three columns of links, on a `brand`
 * Section with extra room at the bottom. The link content is built into the component; the
 * stories only change the frame around it. `SocialButtons` is a row of icon buttons for the
 * social profiles and can be used on its own. For the top of the page use Header.
 */
const meta: Meta<typeof Footer> = {
  component: Footer,
  subcomponents: { SocialButtons },
  title: "SDS Compositions/Footer",
  parameters: { layout: "fullscreen" },
  args: {
    elementType: "footer",
    paddingTop: "1600",
    paddingBottom: "4000",
  },
  argTypes: {
    elementType: { control: "select", options: ["section", "header", "footer"] },
    paddingTop: {
      control: "select",
      options: ["600", "800", "1200", "1600", "4000"],
    },
    paddingBottom: {
      control: "select",
      options: ["600", "800", "1200", "1600", "4000"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Footer>;

/** The footer with its padding as controls. */
export const Playground: Story = {};

/** The footer as it ships: `paddingTop` 1600, `paddingBottom` 4000. On tablet and below the link lists tighten up. */
export const Default: Story = {};

/** `SocialButtons` on their own: four subtle icon buttons that link out. */
export const SocialButtonsRow: Story = {
  parameters: { layout: "centered" },
  render: () => <SocialButtons />,
};
