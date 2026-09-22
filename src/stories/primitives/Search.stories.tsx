import type { Meta, StoryObj } from "@storybook/react";
import { Search } from "primitives";
import { useState } from "react";

/**
 * A search box with a suggestions list. Type and `onSearch` gives you the text; pass the matches
 * back as `results` and they appear in a list under the field; picking one fills the box. Use it
 * to find things in a long list: products, people, orders. For a fixed short list use Select
 * Field, for a plain text answer use Input Field.
 */
const meta: Meta<typeof Search> = {
  component: Search,
  title: "SDS Primitives/Inputs/Search",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    "aria-label": "Search products",
    placeholder: "Search products",
    disabled: false,
  },
  argTypes: {
    "aria-label": { control: "text" },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Search>;

const products = [
  "Lumen Desk Lamp",
  "Lumen Floor Lamp",
  "Lumen Wall Light",
  "Orbit Dashboard",
  "Orbit Reports",
  "Orbit Alerts",
  "Northlight Chair",
  "Northlight Sofa",
  "Northlight Table",
  "Northlight Shelf",
  "Studio Notebook",
  "Studio Pen Set",
];

/** Live search over twelve products. The results list only appears while you type; clear the box and it closes. */
export const Playground: Story = {
  render: (args) => {
    const [results, setResults] = useState<string[]>([]);
    return (
      <Search
        {...args}
        results={results}
        onSearch={(term) =>
          setResults(
            term
              ? products.filter((product) =>
                  product.toLowerCase().includes(term.toLowerCase()),
                )
              : [],
          )
        }
      />
    );
  },
};

/** The `placeholder` tells people what they can search for. */
export const WithPlaceholder: Story = {
  args: { placeholder: "Search by name or order number" },
};

/** `disabled`: greyed out, cannot be focused or typed into. */
export const Disabled: Story = { args: { disabled: true } };
