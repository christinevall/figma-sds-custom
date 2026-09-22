import type { Meta, StoryObj } from "@storybook/react";
import { Header, HeaderAuth } from "compositions";
import { AuthProvider, useAuth } from "data";
import { useEffect, type ReactNode } from "react";

/**
 * The site header: logo on the left, navigation and sign-in on the right, inside a `stroke`
 * Section. Below desktop width the navigation collapses into a menu button that opens a dialog.
 * `HeaderAuth` is the right-hand part on its own: it reads the signed-in user from `useAuth`, so
 * it needs an `AuthProvider` around it (every story here has one). Signed out it shows Log in
 * and Register; signed in, the avatar with a menu. For the bottom of the page use Footer.
 */
const meta: Meta<typeof Header> = {
  component: Header,
  subcomponents: { HeaderAuth },
  title: "SDS Compositions/Header",
  parameters: { layout: "fullscreen" },
  args: {
    elementType: "header",
  },
  argTypes: {
    elementType: { control: "select", options: ["section", "header", "footer"] },
    paddingTop: {
      control: "select",
      options: ["600", "800", "1200", "1600", "4000"],
    },
    paddingBottom: {
      control: "select",
      options: ["600", "800", "1200", "1600", "4000"],
    },
  },
  decorators: [
    (Story) => (
      <AuthProvider>
        <Story />
      </AuthProvider>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof Header>;

/** Clears a sign-in left over from another story before the provider reads it. */
function SignedOut({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  useEffect(() => {
    if (user) logout();
  }, [user, logout]);
  return <>{children}</>;
}

/** Signs in through the mock auth service as soon as the story mounts. */
function SignedIn({ children }: { children: ReactNode }) {
  const { user, isLoading, login } = useAuth();
  useEffect(() => {
    if (!user && !isLoading) {
      login({ email: "alex.rivera@example.com", password: "demo" });
    }
  }, [user, isLoading, login]);
  return <>{children}</>;
}

/** The header with controls. Resize the preview below desktop width to see the menu button. */
export const Playground: Story = {};

/** Nobody is signed in: Log in and Register on the right. Pressing either signs in through the mock service. */
export const LoggedOut: Story = {
  render: (args) => (
    <SignedOut>
      <Header {...args} />
    </SignedOut>
  ),
};

/** Someone is signed in: avatar with a menu holding the profile and Log out. The mock sign-in takes about a second to complete. */
export const LoggedIn: Story = {
  render: (args) => (
    <SignedIn>
      <Header {...args} />
    </SignedIn>
  ),
};
