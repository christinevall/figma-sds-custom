import type { Meta, StoryObj } from "@storybook/react";
import { IconMoreHorizontal } from "icons";
import { Flex } from "layout";
import {
  Button,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableColumnProps,
  TableHead,
  TableRow,
  Tag,
} from "primitives";
import { useState } from "react";
import type { Selection, SortDescriptor } from "react-aria-components";

const orders = [
  { id: 4821, customer: "Alex Rivera", status: "Shipped", total: "$128.00" },
  { id: 4822, customer: "Sam Okafor", status: "Processing", total: "$64.50" },
  { id: 4823, customer: "Jamie Lee", status: "Delivered", total: "$212.30" },
  { id: 4824, customer: "Priya Nair", status: "Cancelled", total: "$39.99" },
  { id: 4825, customer: "Tomás Ferreira", status: "Shipped", total: "$87.10" },
];

/**
 * A table shows records with the same fields in rows and columns: orders, team members, invoices.
 * Mark the identifying column with `isRowHeader` and give the table an `aria-label`. `dense`
 * tightens the rows, `striped` shades every second row, `grid` adds vertical lines, `bleed` lets
 * it run edge to edge inside a Dialog or Card. Rows can be selected (`selectionMode`) and columns
 * sorted (`allowsSorting`). For a simple list of items without columns use List Box.
 */
const meta: Meta<typeof Table> = {
  component: Table,
  title: "SDS Primitives/Table",
  parameters: { layout: "centered" },
  subcomponents: { TableHead, TableBody, TableRow, TableColumn, TableCell },
  args: {
    "aria-label": "Orders",
    bleed: false,
    dense: false,
    grid: false,
    striped: false,
    selectionMode: "none",
  },
  argTypes: {
    bleed: { control: "boolean" },
    dense: { control: "boolean" },
    grid: { control: "boolean" },
    striped: { control: "boolean" },
    selectionMode: {
      control: "select",
      options: ["none", "single", "multiple"],
    },
  },
};
export default meta;
type Story = StoryObj<typeof Table>;

/** Every prop as a control. Start here to try combinations. */
export const Playground: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHead>
        <TableColumn isRowHeader>Order</TableColumn>
        <TableColumn>Customer</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn>Total</TableColumn>
      </TableHead>
      <TableBody>
        <TableRow id={4821}>
          <TableCell>#4821</TableCell>
          <TableCell>Alex Rivera</TableCell>
          <TableCell>Shipped</TableCell>
          <TableCell>$128.00</TableCell>
        </TableRow>
        <TableRow id={4822}>
          <TableCell>#4822</TableCell>
          <TableCell>Sam Okafor</TableCell>
          <TableCell>Processing</TableCell>
          <TableCell>$64.50</TableCell>
        </TableRow>
        <TableRow id={4823}>
          <TableCell>#4823</TableCell>
          <TableCell>Jamie Lee</TableCell>
          <TableCell>Delivered</TableCell>
          <TableCell>$212.30</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

/** The plain table: a header row, one row per record, a line between rows. */
export const Default: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHead>
        <TableColumn isRowHeader>Order</TableColumn>
        <TableColumn>Customer</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn>Total</TableColumn>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>#4821</TableCell>
          <TableCell>Alex Rivera</TableCell>
          <TableCell>Shipped</TableCell>
          <TableCell>$128.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>#4822</TableCell>
          <TableCell>Sam Okafor</TableCell>
          <TableCell>Processing</TableCell>
          <TableCell>$64.50</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>#4823</TableCell>
          <TableCell>Jamie Lee</TableCell>
          <TableCell>Delivered</TableCell>
          <TableCell>$212.30</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

/** `dense` halves the vertical cell padding. For long lists where you want more rows on screen. */
export const Dense: Story = {
  args: { dense: true },
  render: (args) => (
    <Table {...args}>
      <TableHead>
        <TableColumn isRowHeader>Order</TableColumn>
        <TableColumn>Customer</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn>Total</TableColumn>
      </TableHead>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>#{order.id}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.status}</TableCell>
            <TableCell>{order.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

/** `striped` shades every second row instead of drawing lines between rows. */
export const Striped: Story = {
  args: { striped: true },
  render: (args) => (
    <Table {...args}>
      <TableHead>
        <TableColumn isRowHeader>Order</TableColumn>
        <TableColumn>Customer</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn>Total</TableColumn>
      </TableHead>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>#{order.id}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.status}</TableCell>
            <TableCell>{order.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

/** `grid` adds vertical lines between columns. Helpful when cells hold numbers that need to line up. */
export const Grid: Story = {
  args: { grid: true },
  render: (args) => (
    <Table {...args}>
      <TableHead>
        <TableColumn isRowHeader>Order</TableColumn>
        <TableColumn>Customer</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn>Total</TableColumn>
      </TableHead>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>#{order.id}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.status}</TableCell>
            <TableCell>{order.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

/** `bleed` drops the rounded corners and side borders so the table can run edge to edge inside a Dialog Body or Card with `bleed`. On its own it looks the same as Default. */
export const Bleed: Story = {
  args: { bleed: true },
  render: (args) => (
    <Table {...args}>
      <TableHead>
        <TableColumn isRowHeader>Order</TableColumn>
        <TableColumn>Customer</TableColumn>
        <TableColumn>Status</TableColumn>
        <TableColumn>Total</TableColumn>
      </TableHead>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>#{order.id}</TableCell>
            <TableCell>{order.customer}</TableCell>
            <TableCell>{order.status}</TableCell>
            <TableCell>{order.total}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

/** `selectionMode="single"`: one row at a time, chosen with a radio-style checkbox column. Rows need an `id`; keep the selection in your own state. */
export const SingleSelection: Story = {
  args: { selectionMode: "single" },
  render: (args) => {
    const [selected, setSelected] = useState<Selection>(new Set([4822]));
    return (
      <Table
        {...args}
        selectedKeys={selected}
        onSelectionChange={setSelected}
      >
        <TableHead>
          <TableColumn isRowHeader>Order</TableColumn>
          <TableColumn>Customer</TableColumn>
          <TableColumn>Status</TableColumn>
          <TableColumn>Total</TableColumn>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} id={order.id}>
              <TableCell>#{order.id}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

/** `selectionMode="multiple"`: any number of rows, plus a select-all checkbox in the header. */
export const MultipleSelection: Story = {
  args: { selectionMode: "multiple" },
  render: (args) => {
    const [selected, setSelected] = useState<Selection>(
      new Set([4821, 4825]),
    );
    return (
      <Table
        {...args}
        selectedKeys={selected}
        onSelectionChange={setSelected}
      >
        <TableHead>
          <TableColumn isRowHeader>Order</TableColumn>
          <TableColumn>Customer</TableColumn>
          <TableColumn>Status</TableColumn>
          <TableColumn>Total</TableColumn>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} id={order.id}>
              <TableCell>#{order.id}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>{order.status}</TableCell>
              <TableCell>{order.total}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

/** `allowsSorting` on a column shows a sort arrow; `sortDescriptor` and `onSortChange` keep the sort in your state. Columns and rows are passed as data here so the cells can be looked up by column id. */
export const Sorting: Story = {
  render: (args) => {
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
      column: "customer",
      direction: "ascending",
    });
    type Key = "customer" | "status" | "total";
    const columns: ({ name: string; id: Key } & TableColumnProps)[] = [
      { name: "Customer", id: "customer", isRowHeader: true, allowsSorting: true },
      { name: "Status", id: "status", allowsSorting: true },
      { name: "Total", id: "total", allowsSorting: true },
    ];
    const rows: ({ id: number } & { [K in Key]: string })[] = orders;
    const sorted = [...rows].sort((a, b) => {
      const column = sortDescriptor.column as Key;
      const result = a[column].localeCompare(b[column]);
      return sortDescriptor.direction === "descending" ? -result : result;
    });

    return (
      <Table
        {...args}
        sortDescriptor={sortDescriptor}
        onSortChange={setSortDescriptor}
      >
        <TableHead columns={columns}>
          {(column) => (
            <TableColumn
              isRowHeader={column.isRowHeader}
              allowsSorting={column.allowsSorting}
            >
              {column.name}
            </TableColumn>
          )}
        </TableHead>
        <TableBody items={sorted}>
          {(item) => (
            <TableRow columns={columns}>
              {(column) => (
                <TableCell id={column.id}>{item[column.id]}</TableCell>
              )}
            </TableRow>
          )}
        </TableBody>
      </Table>
    );
  },
};

/** `align` on `TableColumn` and `TableCell`: `start` is the default, `center` centers the cell text. `right` exists in the type but has no CSS rule yet, and the header text stays at the start in every case (see GAPS). */
export const ColumnAlignment: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHead>
        <TableColumn isRowHeader>Order</TableColumn>
        <TableColumn>Customer</TableColumn>
        <TableColumn align="center">Items</TableColumn>
        <TableColumn>Total</TableColumn>
      </TableHead>
      <TableBody>
        <TableRow>
          <TableCell>#4821</TableCell>
          <TableCell>Alex Rivera</TableCell>
          <TableCell align="center">3</TableCell>
          <TableCell>$128.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>#4822</TableCell>
          <TableCell>Sam Okafor</TableCell>
          <TableCell align="center">1</TableCell>
          <TableCell>$64.50</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>#4823</TableCell>
          <TableCell>Jamie Lee</TableCell>
          <TableCell align="center">12</TableCell>
          <TableCell>$212.30</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

/** Other components inside cells: a `Tag` with a `scheme` for the status, a small `Button` and an `IconButton` for row actions. */
export const WithActions: Story = {
  render: (args) => {
    const schemes = {
      Delivered: "positive",
      Shipped: "brand",
      Processing: "warning",
      Cancelled: "danger",
    } as const;
    return (
      <Table {...args}>
        <TableHead>
          <TableColumn isRowHeader>Order</TableColumn>
          <TableColumn>Customer</TableColumn>
          <TableColumn>Status</TableColumn>
          <TableColumn>Total</TableColumn>
          <TableColumn>Actions</TableColumn>
        </TableHead>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id}>
              <TableCell>#{order.id}</TableCell>
              <TableCell>{order.customer}</TableCell>
              <TableCell>
                <Tag
                  scheme={schemes[order.status as keyof typeof schemes]}
                  variant="secondary"
                >
                  {order.status}
                </Tag>
              </TableCell>
              <TableCell>{order.total}</TableCell>
              <TableCell>
                <Flex gap="200" alignSecondary="center">
                  <Button size="small" variant="neutral">
                    View
                  </Button>
                  <IconButton
                    size="small"
                    variant="subtle"
                    aria-label="More actions"
                  >
                    <IconMoreHorizontal />
                  </IconButton>
                </Flex>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    );
  },
};

/** Default, dense, striped and grid, stacked, in one view. */
export const AllVariants: Story = {
  render: () => (
    <Flex direction="column" gap="800">
      {(["default", "dense", "striped", "grid"] as const).map((variant) => (
        <Table
          key={variant}
          aria-label={`Orders (${variant})`}
          dense={variant === "dense"}
          striped={variant === "striped"}
          grid={variant === "grid"}
        >
          <TableHead>
            <TableColumn isRowHeader>Order</TableColumn>
            <TableColumn>Customer</TableColumn>
            <TableColumn>Status</TableColumn>
            <TableColumn>Total</TableColumn>
          </TableHead>
          <TableBody>
            {orders.slice(0, 3).map((order) => (
              <TableRow key={order.id}>
                <TableCell>#{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.status}</TableCell>
                <TableCell>{order.total}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ))}
    </Flex>
  ),
};
