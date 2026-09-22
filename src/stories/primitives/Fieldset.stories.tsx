import type { Meta, StoryObj } from "@storybook/react";
import { Flex } from "layout";
import {
  Button,
  ButtonGroup,
  CheckboxField,
  Description,
  Field,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  InputField,
  Keyboard,
  Label,
  Legend,
  RadioField,
  RadioGroup,
  SelectField,
  SelectItem,
  TextareaField,
  formEventTargetToFormData,
} from "primitives";
import { useState } from "react";

/**
 * The pieces that turn single fields into a form. `Form` wraps everything and handles submit;
 * `Fieldset` groups related fields under a `Legend` ("Shipping address") and can disable them all
 * at once; `FieldGroup` spaces the fields inside it. `Field`, `Label`, `Description`, `FieldError`
 * and `Keyboard` are the parts every field is built from, for when you compose your own. For a
 * single field use Input Field, Select Field and the other fields directly.
 */
const meta: Meta<typeof Fieldset> = {
  component: Fieldset,
  subcomponents: { Form, Legend, FieldGroup, Field, Label, Description, FieldError, Keyboard },
  title: "SDS Primitives/Inputs/Fieldset and Form",
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={{ width: 400 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    disabled: false,
  },
  argTypes: {
    disabled: { control: "boolean" },
  },
};
export default meta;
type Story = StoryObj<typeof Fieldset>;

/** A complete shipping-address form. Fill it in and press Save: the submitted data appears below the form. */
export const Playground: Story = {
  render: (args) => {
    const [output, setOutput] = useState("");
    return (
      <Form
        onSubmit={(event) => {
          event.preventDefault();
          const data = formEventTargetToFormData(event.currentTarget);
          setOutput(JSON.stringify(data, null, 2));
        }}
      >
        <Fieldset disabled={args.disabled}>
          <Legend>Shipping address</Legend>
          <FieldGroup>
            <InputField name="name" label="Full name" defaultValue="Alex Rivera" isRequired />
            <InputField name="street" label="Street address" placeholder="12 Harbour Lane" isRequired />
            <Flex gap="300">
              <InputField name="postcode" label="Postcode" placeholder="1012 AB" isRequired />
              <InputField name="city" label="City" placeholder="Amsterdam" isRequired />
            </Flex>
            <SelectField name="country" label="Country" defaultSelectedKey="nl" isRequired>
              <SelectItem id="de">Germany</SelectItem>
              <SelectItem id="es">Spain</SelectItem>
              <SelectItem id="nl">Netherlands</SelectItem>
              <SelectItem id="pt">Portugal</SelectItem>
            </SelectField>
            <RadioGroup name="shipping" label="Shipping method" defaultValue="standard">
              <RadioField value="standard" label="Standard" description="3 to 5 business days, free" />
              <RadioField value="express" label="Express" description="Next business day, 9.90" />
            </RadioGroup>
            <TextareaField
              name="notes"
              label="Delivery notes"
              description="Anything the courier should know."
              placeholder="Leave the parcel at the front desk"
            />
            <CheckboxField name="save" value="yes" label="Save this address for next time" />
          </FieldGroup>
          <ButtonGroup align="end">
            <Button variant="neutral" type="reset">
              Cancel
            </Button>
            <Button type="submit">Save address</Button>
          </ButtonGroup>
        </Fieldset>
        {output && <pre>{output}</pre>}
      </Form>
    );
  },
};

/** `singleLine` puts one field and its button on a row, for example a newsletter sign-up. */
export const SingleLineForm: Story = {
  render: () => (
    <Form singleLine onSubmit={(event) => event.preventDefault()}>
      <InputField name="email" type="email" aria-label="Email" placeholder="you@example.com" />
      <Button type="submit">Subscribe</Button>
    </Form>
  ),
};

/** `disabled` on the Fieldset blocks every field and button inside it, for example while the form is saving. */
export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <Fieldset disabled={args.disabled}>
      <Legend>Billing address</Legend>
      <FieldGroup>
        <InputField name="name" label="Full name" defaultValue="Sam Okafor" />
        <InputField name="street" label="Street address" defaultValue="4 Mill Road" />
        <SelectField name="country" label="Country" defaultSelectedKey="de">
          <SelectItem id="de">Germany</SelectItem>
          <SelectItem id="es">Spain</SelectItem>
        </SelectField>
      </FieldGroup>
      <ButtonGroup align="end">
        <Button type="submit">Save address</Button>
      </ButtonGroup>
    </Fieldset>
  ),
};

/** The building blocks on their own: `Label`, `Description`, `Keyboard` for a shortcut hint, and `FieldError`, which only renders inside a field that is invalid. */
export const Helpers: Story = {
  render: () => (
    <Flex direction="column" gap="400">
      <Field>
        <Label>Label of a field</Label>
        <Description>Description under a field, for a hint or a format.</Description>
      </Field>
      <Keyboard>⌘K</Keyboard>
      <InputField
        label="Email"
        type="email"
        defaultValue="sam.okafor@example"
        isInvalid
        errorMessage="FieldError: shown under an invalid field."
      />
    </Flex>
  ),
};
