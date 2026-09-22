import type { Meta, StoryObj } from "@storybook/react";
import { ProductInfoCard, ProductInfoCardSkeleton } from "compositions";
import { placeholder } from "images";
import { Flex } from "layout";
import { Image } from "primitives";

/**
 * A product in a listing: image, name, price with rating, and a two-line description. Pass the
 * picture as `asset`, usually an Image with `aspectRatio="4-3"`. Put four in a
 * `Flex type="quarter"` for a shop grid. The card has no action of its own; wrap it or add a
 * button around it. For a plan with a price and a button use Pricing Card.
 */
const meta: Meta<typeof ProductInfoCard> = {
  component: ProductInfoCard,
  subcomponents: { ProductInfoCardSkeleton },
  title: "SDS Compositions/Cards/Product Info Card",
  parameters: { layout: "centered" },
  args: {
    heading: "Desk lamp",
    price: "49",
    description: "Warm, dimmable light for late evenings at the desk.",
    rating: 4.6,
    asset: <Image alt="Desk lamp" aspectRatio="4-3" src={placeholder} />,
  },
  argTypes: {
    heading: { control: "text" },
    price: { control: "text" },
    description: { control: "text" },
    rating: { control: { type: "number", min: 0, max: 5, step: 0.1 } },
    asset: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof ProductInfoCard>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** A product with image, price and rating. The name clamps to one line, the description to two. */
export const Default: Story = {};

/** `ProductInfoCardSkeleton` is the loading state. It has no props. */
export const Skeleton: Story = {
  render: () => <ProductInfoCardSkeleton />,
};

/** Four products in a `Flex type="quarter"`, the usual shop grid. */
export const Grid: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <Flex container wrap type="quarter" gap="400" alignSecondary="stretch">
      <ProductInfoCard
        heading="Desk lamp"
        price="49"
        rating={4.6}
        description="Warm, dimmable light for late evenings at the desk."
        asset={<Image alt="Desk lamp" aspectRatio="4-3" src={placeholder} />}
      />
      <ProductInfoCard
        heading="Notebook"
        price="12"
        rating={4.8}
        description="Dotted pages, lies flat, fits in a coat pocket."
        asset={<Image alt="Notebook" aspectRatio="4-3" src={placeholder} />}
      />
      <ProductInfoCard
        heading="Ceramic mug"
        price="18"
        rating={4.3}
        description="Holds 350 ml and keeps drinks warm a little longer."
        asset={<Image alt="Ceramic mug" aspectRatio="4-3" src={placeholder} />}
      />
      <ProductInfoCard
        heading="Wool blanket"
        price="89"
        rating={4.9}
        description="Soft merino wool, woven in a small mill in the north."
        asset={
          <Image alt="Wool blanket" aspectRatio="4-3" src={placeholder} />
        }
      />
    </Flex>
  ),
};
