import type { Meta, StoryObj } from "@storybook/react";
import { ReviewCard } from "compositions";
import { placeholder } from "images";
import { Flex } from "layout";

/**
 * A customer review: a row of `stars` (1 to 5), a title, the review text, and the reviewer with
 * name, date and avatar. Without `src` the avatar shows the first letter of the name. Put several
 * in a `Flex type="quarter"` or `type="third"` under a product. For a quote with a handle
 * instead of a date use Testimonial Card.
 */
const meta: Meta<typeof ReviewCard> = {
  component: ReviewCard,
  title: "SDS Compositions/Cards/Review Card",
  parameters: { layout: "centered" },
  args: {
    stars: 5,
    title: "Exactly what our team needed",
    body: "Setup took ten minutes and the whole team was on board by the end of the week.",
    name: "Priya Nair",
    date: "March 2026",
    src: placeholder,
  },
  argTypes: {
    stars: { control: { type: "number", min: 1, max: 5, step: 1 } },
    title: { control: "text" },
    body: { control: "text" },
    name: { control: "text" },
    date: { control: "text" },
    src: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof ReviewCard>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {};

/** A five-star review with avatar. */
export const Default: Story = {};

/** `stars` from one to five, side by side. */
export const Stars: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <Flex gap="400" alignSecondary="stretch" wrap>
      {[1, 2, 3, 4, 5].map((stars) => (
        <ReviewCard key={stars} {...args} stars={stars} />
      ))}
    </Flex>
  ),
};

/** Without `src` the avatar falls back to the reviewer's initial. */
export const WithoutAvatar: Story = {
  render: (args) => <ReviewCard {...args} src={undefined} />,
};

/** Four reviews in a `Flex type="quarter"`. */
export const Grid: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <Flex container wrap type="quarter" gap="400" alignSecondary="stretch">
      <ReviewCard
        stars={5}
        title="Exactly what our team needed"
        body="Setup took ten minutes and the whole team was on board by the end of the week."
        name="Priya Nair"
        date="March 2026"
        src={placeholder}
      />
      <ReviewCard
        stars={4}
        title="Solid, a few rough edges"
        body="Does what it says. The export could be faster on large projects."
        name="Sam Okafor"
        date="February 2026"
        src={placeholder}
      />
      <ReviewCard
        stars={5}
        title="Replaced three tools"
        body="We cancelled two subscriptions after the first month."
        name="Jamie Lee"
        date="January 2026"
      />
      <ReviewCard
        stars={3}
        title="Good, but pricey"
        body="Works well for us. The Team plan is a stretch for a studio our size."
        name="Tomás Ferreira"
        date="December 2025"
        src={placeholder}
      />
    </Flex>
  ),
};
