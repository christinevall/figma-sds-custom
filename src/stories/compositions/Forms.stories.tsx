import type { Meta, StoryObj } from "@storybook/react";
import { FormBox } from "compositions";
import { Button, ButtonGroup, CheckboxField, InputField } from "primitives";

/**
 * A form inside a bordered box: fields stack with even spacing and stretch to the box width.
 * Use it for sign-in, registration and settings panels that stand on their own on a page.
 * It takes every prop of Form, so `onSubmit` works the same. For fields that belong inside a
 * larger layout use Form and Fieldset directly.
 */
const meta: Meta<typeof FormBox> = {
  component: FormBox,
  title: "SDS Compositions/Forms/Form Box",
  parameters: { layout: "centered" },
  args: {
    singleLine: false,
    onSubmit: (e) => e.preventDefault(),
    children: (
      <>
        <InputField label="Email" name="email" type="email" isRequired />
        <InputField
          label="Password"
          name="password"
          type="password"
          isRequired
        />
        <CheckboxField name="remember" label="Remember me" />
        <ButtonGroup align="justify">
          <Button type="submit">Sign in</Button>
        </ButtonGroup>
      </>
    ),
  },
  argTypes: {
    singleLine: { control: "boolean" },
    onSubmit: { control: false },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof FormBox>;

/** Every prop as a control, with a sign-in form inside. */
export const Playground: Story = {};

/** Email, password, a remember-me checkbox and one full-width button. `onSubmit` prevents the page reload. */
export const SignIn: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <FormBox {...args} onSubmit={(e) => e.preventDefault()}>
        <InputField label="Email" name="email" type="email" isRequired />
        <InputField
          label="Password"
          name="password"
          type="password"
          isRequired
        />
        <CheckboxField name="remember" label="Remember me" />
        <ButtonGroup align="justify">
          <Button type="submit">Sign in</Button>
        </ButtonGroup>
      </FormBox>
    </div>
  ),
};

/** Name, email, password and a terms checkbox. The description under the password says what is required before the person gets it wrong. */
export const Register: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <FormBox {...args} onSubmit={(e) => e.preventDefault()}>
        <InputField label="Full name" name="name" isRequired />
        <InputField label="Email" name="email" type="email" isRequired />
        <InputField
          label="Password"
          name="password"
          type="password"
          description="At least 8 characters."
          isRequired
        />
        <CheckboxField
          name="terms"
          label="I agree to the terms of service"
          isRequired
        />
        <ButtonGroup align="justify">
          <Button type="submit">Create account</Button>
        </ButtonGroup>
      </FormBox>
    </div>
  ),
};

/** A field marked `isInvalid` with an `errorMessage`. The message sits under the field and the border turns red. */
export const WithError: Story = {
  render: (args) => (
    <div style={{ width: 320 }}>
      <FormBox {...args} onSubmit={(e) => e.preventDefault()}>
        <InputField
          label="Email"
          name="email"
          type="email"
          defaultValue="alex.rivera@example"
          isInvalid
          errorMessage="Enter a valid email address, like name@example.com."
        />
        <InputField
          label="Password"
          name="password"
          type="password"
          isRequired
        />
        <ButtonGroup align="justify">
          <Button type="submit">Sign in</Button>
        </ButtonGroup>
      </FormBox>
    </div>
  ),
};
