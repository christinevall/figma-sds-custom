import type { Meta, StoryObj } from "@storybook/react";
import { IconSettings } from "icons";
import {
  Button,
  ButtonDanger,
  ButtonGroup,
  Dialog,
  DialogBody,
  DialogButton,
  DialogClose,
  DialogDescription,
  DialogModal,
  DialogTitle,
  DialogTrigger,
  InputField,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHead,
  TableRow,
  Text,
} from "primitives";
import { useState } from "react";

/**
 * A dialog opens on top of the page for a decision or a short task that must be finished before
 * people continue: confirm a deletion, enter a refund amount, review a small list. `card` floats in
 * the middle of the screen, `sheet` slides up from the bottom and spans the full width. For a
 * quick, non-blocking hint use Tooltip; for a list of actions next to a button use Menu.
 * `DialogButton` bundles trigger, backdrop and dialog; use `DialogTrigger` + `DialogModal` when you
 * need to control the open state yourself.
 */
const meta: Meta<typeof Dialog> = {
  component: Dialog,
  title: "SDS Primitives/Dialog",
  parameters: { layout: "centered" },
  subcomponents: {
    DialogTrigger,
    DialogButton,
    DialogModal,
    DialogTitle,
    DialogDescription,
    DialogBody,
    DialogClose,
  },
  args: {
    type: "card",
  },
  argTypes: {
    type: { control: "select", options: ["card", "sheet"] },
  },
};
export default meta;
type Story = StoryObj<typeof Dialog>;

/** Every prop as a control. Click the button to open the dialog. */
export const Playground: Story = {
  render: (args) => (
    <DialogButton {...args} label="Open dialog">
      {({ close }) => (
        <>
          <DialogClose onPress={close} />
          <DialogTitle>Delete project?</DialogTitle>
          <DialogDescription>
            Northlight will be removed for everyone on the team. This cannot be
            undone.
          </DialogDescription>
          <ButtonGroup>
            <ButtonDanger onPress={close}>Delete project</ButtonDanger>
            <Button variant="subtle" onPress={close}>
              Cancel
            </Button>
          </ButtonGroup>
        </>
      )}
    </DialogButton>
  ),
};

/** `type="card"` is the default: a centered box with a border and a shadow. */
export const Card: Story = {
  args: { type: "card" },
  render: (args) => (
    <DialogButton {...args} label="Delete project">
      {({ close }) => (
        <>
          <DialogClose onPress={close} />
          <DialogTitle>Delete project?</DialogTitle>
          <DialogDescription>
            Northlight will be removed for everyone on the team. This cannot be
            undone.
          </DialogDescription>
          <ButtonGroup>
            <ButtonDanger onPress={close}>Delete project</ButtonDanger>
            <Button variant="subtle" onPress={close}>
              Cancel
            </Button>
          </ButtonGroup>
        </>
      )}
    </DialogButton>
  ),
};

/** `type="sheet"` sits at the bottom edge and spans the full width; the content stays within the page container width. Good for short forms on small screens. */
export const Sheet: Story = {
  args: { type: "sheet" },
  render: (args) => (
    <DialogButton {...args} label="Refund order">
      {({ close }) => (
        <>
          <DialogClose onPress={close} />
          <DialogTitle>Refund order #4821</DialogTitle>
          <DialogDescription>
            The refund reaches the customer's bank account 2 to 3 business days
            after processing.
          </DialogDescription>
          <DialogBody>
            <InputField label="Amount" name="amount" placeholder="$0.00" />
          </DialogBody>
          <ButtonGroup>
            <Button onPress={close}>Refund</Button>
            <Button variant="subtle" onPress={close}>
              Cancel
            </Button>
          </ButtonGroup>
        </>
      )}
    </DialogButton>
  ),
};

/** With `icon`, `DialogButton` renders an Icon Button as the trigger; `label` becomes its accessible name. */
export const WithIconTrigger: Story = {
  render: (args) => (
    <DialogButton
      {...args}
      icon={<IconSettings />}
      label="Project settings"
      variant="neutral"
    >
      {({ close }) => (
        <>
          <DialogClose onPress={close} />
          <DialogTitle>Project settings</DialogTitle>
          <DialogDescription>
            Rename the project or change who can see it.
          </DialogDescription>
          <DialogBody>
            <InputField label="Project name" name="name" defaultValue="Northlight" />
          </DialogBody>
          <ButtonGroup>
            <Button onPress={close}>Save changes</Button>
            <Button variant="subtle" onPress={close}>
              Cancel
            </Button>
          </ButtonGroup>
        </>
      )}
    </DialogButton>
  ),
};

/** Open state in your own `useState`: `DialogModal` takes `isOpen` and `onOpenChange`, so any button, not only the trigger, can open or close it. */
export const Controlled: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button onPress={() => setIsOpen(true)}>Refund order</Button>
        <DialogModal isOpen={isOpen} onOpenChange={setIsOpen}>
          <Dialog {...args}>
            <DialogClose onPress={() => setIsOpen(false)} />
            <DialogTitle>Refund order #4821</DialogTitle>
            <DialogDescription>
              The refund reaches the customer's bank account 2 to 3 business
              days after processing.
            </DialogDescription>
            <DialogBody>
              <InputField label="Amount" name="amount" placeholder="$0.00" />
            </DialogBody>
            <ButtonGroup>
              <Button onPress={() => setIsOpen(false)}>Refund</Button>
              <Button variant="subtle" onPress={() => setIsOpen(false)}>
                Cancel
              </Button>
            </ButtonGroup>
          </Dialog>
        </DialogModal>
      </>
    );
  },
};

/** `DialogBody bleed` removes the side padding so a `Table bleed` runs edge to edge inside the dialog. */
export const BodyBleed: Story = {
  render: (args) => (
    <DialogButton {...args} label="Show team">
      {({ close }) => (
        <>
          <DialogClose onPress={close} />
          <DialogTitle>Team members</DialogTitle>
          <DialogDescription>
            Three people have access to Northlight.
          </DialogDescription>
          <DialogBody bleed>
            <Table bleed aria-label="Team members">
              <TableHead>
                <TableColumn isRowHeader>Name</TableColumn>
                <TableColumn>Role</TableColumn>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>Alex Rivera</TableCell>
                  <TableCell>Owner</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Sam Okafor</TableCell>
                  <TableCell>Editor</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Jamie Lee</TableCell>
                  <TableCell>Viewer</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </DialogBody>
          <ButtonGroup>
            <Button onPress={close}>Done</Button>
          </ButtonGroup>
        </>
      )}
    </DialogButton>
  ),
};

/** Closes only through its buttons. `DialogModal` ignores `isDismissable` (the component drops it), so clicking the backdrop never closes a dialog; `isKeyboardDismissDisabled` also switches off Escape. */
export const NotDismissable: Story = {
  render: (args) => (
    <DialogTrigger>
      <ButtonDanger>Delete project</ButtonDanger>
      <DialogModal isKeyboardDismissDisabled>
        <Dialog {...args}>
          {({ close }) => (
            <>
              <DialogTitle>Delete project?</DialogTitle>
              <DialogDescription>
                Northlight will be removed for everyone on the team. This
                cannot be undone.
              </DialogDescription>
              <DialogBody>
                <Text>Choose Delete project or Cancel to continue.</Text>
              </DialogBody>
              <ButtonGroup>
                <ButtonDanger onPress={close}>Delete project</ButtonDanger>
                <Button variant="subtle" onPress={close}>
                  Cancel
                </Button>
              </ButtonGroup>
            </>
          )}
        </Dialog>
      </DialogModal>
    </DialogTrigger>
  ),
};
