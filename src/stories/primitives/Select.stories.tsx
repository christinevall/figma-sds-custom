import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import { SelectField, SelectItem } from "primitives";

/**
 * A dropdown to pick one option from a fixed list, with its label, optional description and
 * error message in one piece. Use it for five or more options, or when the options must not be
 * misspelled: country, currency, role. For two to four options use Radio; to let people type a
 * value use Input Field; to search a long list use Search. Each `SelectItem` needs an `id`.
 */
const meta: Meta<typeof SelectField> = {
  component: SelectField,
  subcomponents: { SelectItem },
  title: "SDS Primitives/Inputs/Select Field",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 320 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    label: "Country",
    description: "Where the order ships to.",
    placeholder: "Choose a country",
    isRequired: false,
    isDisabled: false,
    isInvalid: false,
    children: [
      <SelectItem key="de" id="de">
        Germany
      </SelectItem>,
      <SelectItem key="es" id="es">
        Spain
      </SelectItem>,
      <SelectItem key="pt" id="pt">
        Portugal
      </SelectItem>,
      <SelectItem key="nl" id="nl">
        Netherlands
      </SelectItem>,
    ],
  },
  argTypes: {
    label: { control: "text" },
    description: { control: "text" },
    placeholder: { control: "text" },
    errorMessage: { control: "text" },
    isRequired: { control: "boolean" },
    isDisabled: { control: "boolean" },
    isInvalid: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof SelectField>;

/** Every prop as a control. Open the dropdown and pick an option. */
export const Playground: Story = {};

/** Nothing selected yet; the `placeholder` shows in the closed field. */
export const Default: Story = { args: { placeholder: "Choose a country" } };

/** An option selected from the start, via `defaultSelectedKey` matching a `SelectItem` `id`. */
export const Preselected: Story = { args: { defaultSelectedKey: "es" } };

/** `isRequired` marks the field as required. Nothing changes visually until the form is submitted; the browser then flags an empty field and the error appears. */
export const Required: Story = { args: { isRequired: true } };

/** `isDisabled`: greyed out, the dropdown cannot be opened. */
export const Disabled: Story = {
  args: { isDisabled: true, defaultSelectedKey: "de" },
};

/** `isInvalid` turns the border red and shows `errorMessage` under the field. */
export const Error: Story = {
  args: { isInvalid: true, errorMessage: "Choose the country the order ships to." },
};

const countries = [
  { id: "de", name: "Germany" },
  { id: "es", name: "Spain" },
  { id: "pt", name: "Portugal" },
  { id: "nl", name: "Netherlands" },
  { id: "it", name: "Italy" },
];

/** Options from data: pass `items` and render each one with a function. Use this when the list comes from an API. */
export const WithItems: Story = {
  render: () => (
    <SelectField label="Country" placeholder="Choose a country" items={countries}>
      {(country) => <SelectItem id={country.id}>{country.name}</SelectItem>}
    </SelectField>
  ),
};

/** Empty, preselected, required, disabled and error in one view. */
export const AllStates: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <SelectField label="Country" placeholder="Choose a country" items={countries}>
        {(country) => <SelectItem id={country.id}>{country.name}</SelectItem>}
      </SelectField>
      <SelectField label="Country" defaultSelectedKey="es" items={countries}>
        {(country) => <SelectItem id={country.id}>{country.name}</SelectItem>}
      </SelectField>
      <SelectField label="Country" placeholder="Choose a country" isRequired items={countries}>
        {(country) => <SelectItem id={country.id}>{country.name}</SelectItem>}
      </SelectField>
      <SelectField label="Country" defaultSelectedKey="de" isDisabled items={countries}>
        {(country) => <SelectItem id={country.id}>{country.name}</SelectItem>}
      </SelectField>
      <SelectField
        label="Country"
        placeholder="Choose a country"
        isInvalid
        errorMessage="Choose the country the order ships to."
        items={countries}
      >
        {(country) => <SelectItem id={country.id}>{country.name}</SelectItem>}
      </SelectField>
    </Flex>
  ),
};
