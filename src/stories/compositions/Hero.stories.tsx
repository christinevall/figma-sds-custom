import type { Meta, StoryObj } from "@storybook/react";
import { Hero } from "compositions";
import { placeholder } from "images";
import { Button, ButtonGroup, TextContentTitle } from "primitives";

/**
 * The opening band of a page: a Section with `padding="1600"` and a centred column inside
 * for a title, a line of text and one or two buttons. It takes every Section prop (`variant`,
 * `padding`, `src` for an image) plus `flexProps` for the column, so `alignSecondary="start"`
 * makes a left-aligned hero. For any other band use Section with your own Flex inside.
 */
const meta: Meta<typeof Hero> = {
  component: Hero,
  title: "SDS Compositions/Hero",
  parameters: { layout: "fullscreen" },
  args: {
    elementType: "section",
    padding: "1600",
    variant: "subtle",
    children: (
      <>
        <TextContentTitle
          align="center"
          title="Design once, ship everywhere"
          subtitle="Orbit Analytics turns your product data into answers your whole team can read."
        />
        <ButtonGroup align="center">
          <Button>Start free trial</Button>
          <Button variant="neutral">Book a demo</Button>
        </ButtonGroup>
      </>
    ),
  },
  argTypes: {
    elementType: { control: "select", options: ["section", "header", "footer"] },
    padding: {
      control: "select",
      options: ["600", "800", "1200", "1600", "4000"],
    },
    paddingTop: {
      control: "select",
      options: ["600", "800", "1200", "1600", "4000"],
    },
    paddingBottom: {
      control: "select",
      options: ["600", "800", "1200", "1600", "4000"],
    },
    variant: {
      control: "select",
      options: ["subtle", "brand", "neutral", "stroke", "image"],
    },
    src: { control: "text" },
    flexProps: { control: "object" },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof Hero>;

/** Every prop as a control. `flexProps` is an object; try `{ "alignSecondary": "start" }`. */
export const Playground: Story = {};

/** Title, subtitle and two buttons, centred on a `subtle` background. */
export const Default: Story = { args: { variant: "subtle" } };

/** `variant="brand"` for the strongest opening. Text turns to the on-brand colour. */
export const Brand: Story = { args: { variant: "brand" } };

/** `variant="image"` with a `src`. More padding so the picture shows around the text. */
export const WithImage: Story = {
  args: { variant: "image", src: placeholder, padding: "4000" },
};

/** Left-aligned: `flexProps` sets the column to `alignSecondary="start"` and the title to `align="start"`. */
export const LeftAligned: Story = {
  args: {
    flexProps: { alignSecondary: "start" },
    children: (
      <>
        <TextContentTitle
          align="start"
          title="Design once, ship everywhere"
          subtitle="Orbit Analytics turns your product data into answers your whole team can read."
        />
        <ButtonGroup align="start">
          <Button>Start free trial</Button>
          <Button variant="neutral">Book a demo</Button>
        </ButtonGroup>
      </>
    ),
  },
};
