import type { Meta, StoryObj } from "@storybook/react";
import {
  Pagination,
  PaginationGap,
  PaginationList,
  PaginationNext,
  PaginationPage,
  PaginationPrevious,
} from "primitives";

/**
 * Pagination moves through a long list one page at a time: orders, search results, a customer
 * list. Previous and Next sit at the edges, the page numbers in between; `current` marks the page
 * you are on and `PaginationGap` stands in for skipped pages. Every page is a link, so pass an
 * `href`. The number list hides below tablet width (600px) and only Previous and Next remain.
 * For a short list that fits on one screen, use no pagination at all.
 */
const meta: Meta<typeof Pagination> = {
  component: Pagination,
  title: "SDS Primitives/Pagination",
  parameters: { layout: "centered" },
  subcomponents: {
    PaginationPrevious,
    PaginationNext,
    PaginationList,
    PaginationPage,
    PaginationGap,
  },
  args: {
    "aria-label": "Page navigation",
  },
  argTypes: {
    "aria-label": { control: "text" },
  },
};
export default meta;
type Story = StoryObj<typeof Pagination>;

/** A middle page with a gap before the last pages. `current` marks page 3. */
export const Playground: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationPrevious href="https://example.com/orders?page=2" />
      <PaginationList>
        <PaginationPage href="https://example.com/orders?page=1">1</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=2">2</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=3" current>
          3
        </PaginationPage>
        <PaginationPage href="https://example.com/orders?page=4">4</PaginationPage>
        <PaginationGap />
        <PaginationPage href="https://example.com/orders?page=41">41</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=42">42</PaginationPage>
      </PaginationList>
      <PaginationNext href="https://example.com/orders?page=4" />
    </Pagination>
  ),
};

/** On the first page, leave the `href` off `PaginationPrevious`. Note: the button then has no link but is not visually disabled (see GAPS). */
export const FirstPage: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationPrevious />
      <PaginationList>
        <PaginationPage href="https://example.com/orders?page=1" current>
          1
        </PaginationPage>
        <PaginationPage href="https://example.com/orders?page=2">2</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=3">3</PaginationPage>
        <PaginationGap />
        <PaginationPage href="https://example.com/orders?page=41">41</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=42">42</PaginationPage>
      </PaginationList>
      <PaginationNext href="https://example.com/orders?page=2" />
    </Pagination>
  ),
};

/** On the last page, leave the `href` off `PaginationNext`. */
export const LastPage: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationPrevious href="https://example.com/orders?page=41" />
      <PaginationList>
        <PaginationPage href="https://example.com/orders?page=1">1</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=2">2</PaginationPage>
        <PaginationGap />
        <PaginationPage href="https://example.com/orders?page=40">40</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=41">41</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=42" current>
          42
        </PaginationPage>
      </PaginationList>
      <PaginationNext />
    </Pagination>
  ),
};

/** Five pages, all shown, no gap needed. */
export const FewPages: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationPrevious href="https://example.com/orders?page=1" />
      <PaginationList>
        <PaginationPage href="https://example.com/orders?page=1">1</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=2" current>
          2
        </PaginationPage>
        <PaginationPage href="https://example.com/orders?page=3">3</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=4">4</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=5">5</PaginationPage>
      </PaginationList>
      <PaginationNext href="https://example.com/orders?page=3" />
    </Pagination>
  ),
};

/** Deep inside a long list: a gap on both sides of the current page. */
export const ManyPages: Story = {
  render: (args) => (
    <Pagination {...args}>
      <PaginationPrevious href="https://example.com/orders?page=119" />
      <PaginationList>
        <PaginationPage href="https://example.com/orders?page=1">1</PaginationPage>
        <PaginationGap />
        <PaginationPage href="https://example.com/orders?page=119">119</PaginationPage>
        <PaginationPage href="https://example.com/orders?page=120" current>
          120
        </PaginationPage>
        <PaginationPage href="https://example.com/orders?page=121">121</PaginationPage>
        <PaginationGap />
        <PaginationPage href="https://example.com/orders?page=248">248</PaginationPage>
      </PaginationList>
      <PaginationNext href="https://example.com/orders?page=121" />
    </Pagination>
  ),
};
