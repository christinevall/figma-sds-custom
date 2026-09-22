import type { Meta, StoryObj } from "@storybook/react";
import { placeholder } from "images";
import { Flex } from "layout";
import { Image, Picture, PictureSource, TextSmall } from "primitives";

/**
 * An image with a fixed shape: `aspectRatio` crops it to a square, 16:9 or 4:3, `size` sets its
 * height, and `variant="rounded"` (the default) softens the corners. While it loads a grey box
 * of the same shape holds the space. `alt` is required: a short description, or an empty string
 * for decoration. For a person's picture use Avatar; for different files per screen size wrap it
 * in `Picture` with `PictureSource`.
 */
const meta: Meta<typeof Image> = {
  component: Image,
  subcomponents: { Picture, PictureSource },
  title: "SDS Primitives/Image",
  parameters: { layout: "centered" },
  args: {
    src: placeholder,
    alt: "Product photo",
    aspectRatio: "natural",
    size: "medium",
    variant: "rounded",
  },
  argTypes: {
    src: { control: "text" },
    alt: { control: "text" },
    aspectRatio: {
      control: "select",
      options: ["1-1", "16-9", "4-3", "fill", "natural"],
    },
    size: {
      control: "select",
      options: ["small", "medium", "large", "fill", "natural"],
    },
    variant: { control: "select", options: ["default", "rounded"] },
  },
};
export default meta;
type Story = StoryObj<typeof Image>;

/** Every prop as a control. The code default for `size` is `natural`; `medium` is set here so the demo image fits. */
export const Playground: Story = {};

/** The three fixed ratios at `size="small"`. The image is cropped from the centre. */
export const AspectRatios: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="end">
      {(["1-1", "16-9", "4-3"] as const).map((aspectRatio) => (
        <Flex key={aspectRatio} direction="column" gap="100" alignSecondary="center">
          <Image {...args} aspectRatio={aspectRatio} size="small" />
          <TextSmall>{aspectRatio}</TextSmall>
        </Flex>
      ))}
    </Flex>
  ),
};

/** `size` sets the height: `small`, `medium`, `large`. The width follows the aspect ratio. */
export const Sizes: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="end">
      <Image {...args} aspectRatio="1-1" size="small" />
      <Image {...args} aspectRatio="1-1" size="medium" />
      <Image {...args} aspectRatio="1-1" size="large" />
    </Flex>
  ),
};

/** `rounded` (the default) next to `default` with square corners. */
export const Variants: Story = {
  render: (args) => (
    <Flex gap="300" alignSecondary="center">
      <Image {...args} aspectRatio="1-1" size="small" variant="rounded" />
      <Image {...args} aspectRatio="1-1" size="small" variant="default" />
    </Flex>
  ),
};

/** `aspectRatio="fill"` takes the full width of its box; the height still comes from `size`. Here a 240×160 box with `size="small"`. */
export const Fill: Story = {
  render: (args) => (
    <div style={{ width: 240, height: 160 }}>
      <Image {...args} aspectRatio="fill" size="small" />
    </div>
  ),
};

/** `srcSet` and `sizes` let the browser pick a file for the screen width. The demo uses the same file twice. */
export const SrcSet: Story = {
  args: {
    srcSet: `${placeholder} 600w, ${placeholder} 1200w`,
    sizes: "(max-width: 600px) 600px, 1200px",
  },
};

/** `Picture` with `PictureSource` per media query, and the Image as the fallback. Different files per screen size. */
export const WithPicture: Story = {
  render: (args) => (
    <Picture>
      <PictureSource media="(max-width: 599px)" srcSet={placeholder} />
      <PictureSource media="(min-width: 600px)" srcSet={placeholder} />
      <Image {...args} />
    </Picture>
  ),
};
