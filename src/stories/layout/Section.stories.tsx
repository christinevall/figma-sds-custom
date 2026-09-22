import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Flex, Section } from "layout";
import { TextContentTitle, TextHeading } from "primitives";

/**
 * A full-width band of a page: hero, feature row, footer. `variant` sets the background
 * (`subtle`, `brand`, `neutral`, `stroke`, or `image` with a `src`), `padding` the space above
 * and below on the spacing scale, and `elementType` whether it renders as a `section`, `header`
 * or `footer`. Put a `Flex container` inside to centre the content. For a ready-made hero use
 * Hero; for the site header and footer use Header and Footer.
 */
const meta: Meta<typeof Section> = {
  component: Section,
  title: "SDS Layout/Section",
  parameters: { layout: "fullscreen" },
  args: {
    elementType: "section",
    padding: "600",
    variant: "subtle",
    children: (
      <Flex container alignPrimary="center">
        <TextContentTitle
          align="center"
          title="Plan your next release"
          subtitle="Everything your team ships, in one place."
        />
      </Flex>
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
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof Section>;

/** Every prop as a control. Pick `image` as the variant and paste a `src` to see the image band. */
export const Playground: Story = {};

/** The default. A light background that separates the band from the page without drawing attention. */
export const Subtle: Story = { args: { variant: "subtle" } };

/** The brand colour as background. Text inside switches to the on-brand colour. Use it once per page, for the message that matters most. */
export const Brand: Story = { args: { variant: "brand" } };

/** A neutral background for content that should feel calm, for example a testimonial row. */
export const Neutral: Story = { args: { variant: "neutral" } };

/** No background, a border above and below. Use it when the band should sit on the page colour but still read as a unit. */
export const Stroke: Story = { args: { variant: "stroke" } };

/** A photo as background; `src` is required with this variant. Give it more padding so the image shows. */
export const Image: Story = {
  args: { variant: "image", src: placeholder, padding: "4000" },
};

/** The five `padding` steps, stacked. `paddingTop` and `paddingBottom` override one side each. */
export const Padding: Story = {
  render: () => (
    <>
      {(["600", "800", "1200", "1600", "4000"] as const).map((padding) => (
        <Section key={padding} variant="stroke" padding={padding}>
          <Flex container alignPrimary="center">
            <TextHeading>padding {padding}</TextHeading>
          </Flex>
        </Section>
      ))}
    </>
  ),
};

/** The same band as `header`, `section` and `footer`. Nothing changes visually; the HTML element does, which is what assistive technology reads. */
export const ElementTypes: Story = {
  render: () => (
    <>
      {(["header", "section", "footer"] as const).map((elementType) => (
        <Section key={elementType} variant="stroke" elementType={elementType}>
          <Flex container alignPrimary="center">
            <TextHeading>{elementType}</TextHeading>
          </Flex>
        </Section>
      ))}
    </>
  ),
};

/** Every variant stacked, in the order a page might use them. */
export const AllVariants: Story = {
  render: () => (
    <>
      {(["subtle", "brand", "neutral", "stroke"] as const).map((variant) => (
        <Section key={variant} variant={variant} padding="1200">
          <Flex container alignPrimary="center">
            <TextHeading>{variant}</TextHeading>
          </Flex>
        </Section>
      ))}
      <Section variant="image" src={placeholder} padding="1200">
        <Flex container alignPrimary="center">
          <TextHeading>image</TextHeading>
        </Flex>
      </Section>
    </>
  ),
};
