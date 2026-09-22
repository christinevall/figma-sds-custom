import type { Meta, StoryObj } from "@storybook/react";
import { TestimonialCard } from "compositions";
import { placeholder } from "images";
import { Flex } from "layout";

/**
 * A short quote with the person behind it: `heading` is the quote, `name` and `username` the
 * attribution, and the avatar shows `src` or falls back to `initials`. Put three in a
 * `Flex type="third"` on a landing page. For a rating with a date use Review Card.
 */
const meta: Meta<typeof TestimonialCard> = {
  component: TestimonialCard,
  title: "SDS Compositions/Cards/Testimonial Card",
  parameters: { layout: "centered" },
  args: {
    heading: "“Lumen Studio cut our review time in half.”",
    name: "Sam Okafor",
    username: "samokafor",
    initials: "SO",
  },
  argTypes: {
    heading: { control: "text" },
    name: { control: "text" },
    username: { control: "text" },
    initials: { control: "text" },
    src: { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof TestimonialCard>;

/** Every prop as a control. Paste an image URL into `src` to replace the initials. */
export const Playground: Story = {};

/** With `src` the avatar shows the person's picture. */
export const WithImage: Story = { args: { src: placeholder } };

/** Without `src` the avatar shows `initials`. Give two letters; the avatar is not derived from the name. */
export const WithInitials: Story = { args: { initials: "SO" } };

/** Three testimonials in a `Flex type="third"`. */
export const Row: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <Flex container wrap type="third" gap="400" alignSecondary="stretch">
      <TestimonialCard
        heading="“Lumen Studio cut our review time in half.”"
        name="Sam Okafor"
        username="samokafor"
        src={placeholder}
      />
      <TestimonialCard
        heading="“The first tool our designers and developers both wanted.”"
        name="Mei Tanaka"
        username="meitanaka"
        initials="MT"
      />
      <TestimonialCard
        heading="“We shipped the redesign two weeks early.”"
        name="Alex Rivera"
        username="alexrivera"
        src={placeholder}
      />
    </Flex>
  ),
};
