import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "compositions";
import { IconActivity } from "icons";
import { placeholder } from "images";
import { Flex } from "layout";
import { Button, ButtonGroup, Image, Text, TextHeading } from "primitives";

/**
 * A card groups a heading, some text and an action into one block. `default` has no border and
 * sits on the page, `stroke` adds a border and shadow, `brand` fills it with the brand colour.
 * An `asset` (an icon or an image) goes before the content; `direction="horizontal"` puts it to
 * the left on desktop. Content is whatever you place inside. For a price tier, a product, a
 * review, a stat or a quote use the ready-made cards next to this one.
 */
const meta: Meta<typeof Card> = {
  component: Card,
  title: "SDS Compositions/Cards/Card",
  parameters: { layout: "centered" },
  args: {
    direction: "vertical",
    padding: "600",
    variant: "default",
    children: (
      <>
        <TextHeading>Shipping address</TextHeading>
        <Text>
          Orders ship within two working days. You can change the address any
          time before dispatch.
        </Text>
        <ButtonGroup align="start">
          <Button variant="neutral">Edit address</Button>
        </ButtonGroup>
      </>
    ),
  },
  argTypes: {
    direction: { control: "select", options: ["horizontal", "vertical"] },
    padding: { control: "select", options: ["600", "800"] },
    variant: { control: "select", options: ["default", "stroke", "brand"] },
    asset: { control: false },
    interactionProps: { control: false },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof Card>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** No border, no shadow. Use it inside a coloured Section or a Panel where the surround gives the edge. */
export const Default: Story = { args: { variant: "default" } };

/** A border and a soft shadow. The usual choice on a plain page background. */
export const Stroke: Story = { args: { variant: "stroke" } };

/** The brand colour as background, text switches to on-brand. Use it to lift one card above its neighbours, for example the recommended plan. */
export const Brand: Story = { args: { variant: "brand" } };

/** `direction="horizontal"` puts the asset beside the content. On mobile every card goes back to vertical. */
export const Horizontal: Story = {
  args: {
    direction: "horizontal",
    variant: "stroke",
    asset: (
      <Image
        alt="Order preview"
        aspectRatio="1-1"
        size="small"
        src={placeholder}
      />
    ),
  },
};

/** The two paddings. `600` is the default for cards in a row; `800` gives a single card more air. Without `padding` the content touches the edge. */
export const Padding: Story = {
  render: (args) => (
    <Flex gap="400" alignSecondary="stretch">
      <Card {...args} variant="stroke" padding="600" />
      <Card {...args} variant="stroke" padding="800" />
    </Flex>
  ),
};

/** An icon as the `asset`. Any icon from `icons` works; `size="32"` reads well above a heading. */
export const WithIcon: Story = {
  args: { variant: "stroke", asset: <IconActivity size="32" /> },
};

/** An image as the `asset`. Give it an `aspectRatio` and a `size` so the card keeps its shape while it loads. */
export const WithImage: Story = {
  args: {
    variant: "stroke",
    asset: (
      <Image
        alt="Order preview"
        aspectRatio="1-1"
        size="small"
        src={placeholder}
      />
    ),
  },
};

/** `interactionProps` makes the whole card a link or a button. Give it an `aria-label` that says where it goes; the button inside stays clickable on its own. */
export const Interactive: Story = {
  args: {
    variant: "stroke",
    interactionProps: {
      href: "https://example.com/orders/4821",
      "aria-label": "Open order 4821",
    },
  },
};

/** Every variant in both paddings, each with an icon asset. */
export const AllVariants: Story = {
  render: (args) => (
    <Flex direction="column" gap="400">
      {(["600", "800"] as const).map((padding) => (
        <Flex key={padding} gap="400" alignSecondary="stretch">
          {(["default", "stroke", "brand"] as const).map((variant) => (
            <Card
              key={variant}
              {...args}
              variant={variant}
              padding={padding}
              asset={<IconActivity size="32" />}
            />
          ))}
        </Flex>
      ))}
    </Flex>
  ),
};
