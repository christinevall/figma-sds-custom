import type { Meta, StoryObj } from "@storybook/react";
import { PricingCard, PricingCardSkeleton } from "compositions";
import { Flex } from "layout";

/**
 * A price tier: heading, price with currency and interval label, an optional feature `list`
 * and one action button. Put two or three side by side in a `Flex type="third"` and mark the
 * recommended one with `variant="brand"`. `size="small"` puts the heading and price on one
 * line for compact comparisons. For a product with an image and rating use Product Info Card.
 */
const meta: Meta<typeof PricingCard> = {
  component: PricingCard,
  subcomponents: { PricingCardSkeleton },
  title: "SDS Compositions/Cards/Pricing Card",
  parameters: { layout: "centered" },
  args: {
    sku: "starter-month",
    interval: "month",
    heading: "Starter",
    price: "9",
    priceCurrency: "$",
    priceLabel: "/ mo",
    size: "large",
    variant: "stroke",
    action: "Choose Starter",
    actionVariant: "primary",
    actionDisabled: false,
    onAction: () => {},
  },
  argTypes: {
    sku: { control: "text" },
    interval: { control: "select", options: ["month", "year"] },
    heading: { control: "text" },
    price: { control: "text" },
    priceCurrency: { control: "text" },
    priceLabel: { control: "text" },
    size: { control: "select", options: ["small", "large"] },
    variant: { control: "select", options: ["default", "stroke", "brand"] },
    action: { control: "text" },
    actionVariant: {
      control: "select",
      options: ["primary", "neutral", "subtle"],
    },
    actionDisabled: { control: "boolean" },
    list: { control: "object" },
    actionIcon: { control: false },
    listSlot: { control: false },
    onAction: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof PricingCard>;

/** Every prop as a control. Add lines to `list` to see the feature list. */
export const Playground: Story = {};

/** The default: `stroke` card, large price, primary action. */
export const Default: Story = { args: { variant: "stroke" } };

/** `variant="brand"` for the recommended tier. Switch the action to `neutral` so it stands out on the brand colour. */
export const Brand: Story = {
  args: { variant: "brand", actionVariant: "neutral" },
};

/** `size="small"`: heading and price share one line and the card gets less padding. For dense comparison tables. */
export const Small: Story = { args: { size: "small" } };

/** `list` renders each string as a line of a Text List. Keep the lines short and parallel. */
export const WithList: Story = {
  args: { list: ["3 projects", "5 GB storage", "Email support"] },
};

/** `actionDisabled` for the plan the person is already on. Change the label so the reason is clear. */
export const ActionDisabled: Story = {
  args: { action: "Current plan", actionDisabled: true },
};

/** `PricingCardSkeleton` is the loading state, in both sizes. It takes only `size`. */
export const Skeleton: Story = {
  render: () => (
    <Flex gap="400" alignSecondary="start">
      <PricingCardSkeleton size="large" />
      <PricingCardSkeleton size="small" />
    </Flex>
  ),
};

/** Three tiers side by side in a `Flex type="third"`, the middle one marked as recommended. */
export const ThreeTiers: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <Flex container wrap type="third" gap="400" alignSecondary="stretch">
      <PricingCard
        sku="starter-month"
        interval="month"
        heading="Starter"
        price="9"
        priceCurrency="$"
        priceLabel="/ mo"
        action="Choose Starter"
        onAction={() => {}}
        list={["3 projects", "5 GB storage", "Email support"]}
      />
      <PricingCard
        sku="team-month"
        interval="month"
        heading="Team"
        price="29"
        priceCurrency="$"
        priceLabel="/ mo"
        variant="brand"
        action="Choose Team"
        actionVariant="neutral"
        onAction={() => {}}
        list={["Unlimited projects", "50 GB storage", "Priority support"]}
      />
      <PricingCard
        sku="business-month"
        interval="month"
        heading="Business"
        price="79"
        priceCurrency="$"
        priceLabel="/ mo"
        action="Choose Business"
        onAction={() => {}}
        list={["Unlimited projects", "500 GB storage", "Dedicated support"]}
      />
    </Flex>
  ),
};
