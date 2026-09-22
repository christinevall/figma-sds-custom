import type { Meta, StoryObj } from "@storybook/react";
import { Flex, Grid, GridItem } from "layout";
import { TextSmallStrong } from "primitives";

const renderChild = (text: string) => (
  <div
    style={{
      display: "grid",
      placeItems: "center",
      padding: "0.5rem 1rem",
      background: "var(--sds-color-background-brand-default)",
      color: "var(--sds-color-text-brand-on-brand)",
      height: "100%",
      minHeight: "40px",
    }}
  >
    {text}
  </div>
);

/**
 * Grid lays children out in rows and columns at once. `columns` and `rows` take any CSS grid
 * template (`repeat(3, 1fr)`, `200px 1fr`), `gap` uses the spacing scale, and a `GridItem` can
 * span columns or rows or sit in a named area. Use it for dashboards, galleries and page
 * skeletons with a sidebar. For a single row or column of things, or the responsive column grid
 * with `minor`/`major` shares, use Flex instead.
 */
const meta: Meta<typeof Grid> = {
  component: Grid,
  subcomponents: { GridItem },
  title: "SDS Layout/Grid",
  parameters: { layout: "padded" },
  args: {
    columns: "repeat(3, 1fr)",
    rows: "none",
    gap: "200",
    container: false,
    justifyItems: "stretch",
    alignItems: "stretch",
    children: Array.from({ length: 9 }, (_, i) => (
      <GridItem key={i}>{renderChild(`Item ${i + 1}`)}</GridItem>
    )),
  },
  argTypes: {
    columns: { control: "text" },
    rows: { control: "text" },
    gap: {
      control: "select",
      options: ["100", "200", "300", "400", "600", "800", "1200", "1600"],
    },
    columnGap: {
      control: "select",
      options: ["100", "200", "300", "400", "600", "800", "1200", "1600"],
    },
    rowGap: {
      control: "select",
      options: ["100", "200", "300", "400", "600", "800", "1200", "1600"],
    },
    flow: {
      control: "select",
      options: ["row", "column", "row dense", "column dense"],
    },
    container: { control: "boolean" },
    justifyItems: {
      control: "select",
      options: ["start", "end", "center", "stretch"],
    },
    alignItems: {
      control: "select",
      options: ["start", "end", "center", "stretch"],
    },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof Grid>;

/** Every prop as a control. Nine items in three columns; change `columns` to any grid template. */
export const Playground: Story = {};

/** `GridItem` with `column` and `row` in CSS "start / span" form. Items can span several columns or rows. */
export const WithGridItems: Story = {
  args: { columns: "repeat(5, 1fr)", rows: "auto auto auto" },
  render: (args) => (
    <Grid {...args}>
      <GridItem column="1 / span 3" row="1">
        {renderChild("Spans 3 columns")}
      </GridItem>
      <GridItem column="4 / span 2" row="1">
        {renderChild("Spans 2 columns")}
      </GridItem>
      <GridItem column="1" row="2 / span 2">
        {renderChild("Spans 2 rows")}
      </GridItem>
      <GridItem column="2 / span 2" row="2">
        {renderChild("Item 4")}
      </GridItem>
      <GridItem column="2 / span 2" row="3">
        {renderChild("Item 5")}
      </GridItem>
      <GridItem column="4" row="2 / span 2">
        {renderChild("Spans 2 rows")}
      </GridItem>
      <GridItem column="5" row="2 / span 2">
        {renderChild("Spans 2 rows")}
      </GridItem>
    </Grid>
  ),
};

/** Named areas for a page skeleton. There is no `areas` prop, so the template goes in `style`; each `GridItem` picks its `area` by name. */
export const Areas: Story = {
  args: { columns: "repeat(5, 1fr)", rows: "auto auto auto" },
  render: (args) => (
    <Grid
      {...args}
      style={{
        gridTemplateAreas: `
          "header header header header header"
          "sidebar main main main aside"
          "sidebar footer footer footer aside"
        `,
      }}
    >
      <GridItem area="header">{renderChild("Header")}</GridItem>
      <GridItem area="sidebar">{renderChild("Sidebar")}</GridItem>
      <GridItem area="main">{renderChild("Main content")}</GridItem>
      <GridItem area="aside">{renderChild("Aside")}</GridItem>
      <GridItem area="footer">{renderChild("Footer")}</GridItem>
    </Grid>
  ),
};

/** A magazine-style layout: one lead article across three columns, the rest filling in around it. */
export const CardLayout: Story = {
  args: { columns: "repeat(5, 1fr)", rows: "auto", gap: "400" },
  render: (args) => (
    <Grid {...args}>
      <GridItem column="1 / span 3" row="1">
        {renderChild("Article 1")}
      </GridItem>
      <GridItem column="4 / span 2" row="1">
        {renderChild("Article 2")}
      </GridItem>
      <GridItem column="1" row="2 / span 2">
        {renderChild("Article 3")}
      </GridItem>
      <GridItem column="2 / span 2" row="2">
        {renderChild("Article 4")}
      </GridItem>
      <GridItem column="2 / span 2" row="3">
        {renderChild("Article 5")}
      </GridItem>
      <GridItem column="4" row="2 / span 2">
        {renderChild("Article 6")}
      </GridItem>
      <GridItem column="5" row="2 / span 2">
        {renderChild("Article 7")}
      </GridItem>
    </Grid>
  ),
};

/** `columnGap` and `rowGap` set the two directions separately; `gap` sets both at once. */
export const Gaps: Story = {
  render: (args) => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>columnGap 800, rowGap 200</TextSmallStrong>
        <Grid {...args} gap={undefined} columnGap="800" rowGap="200" />
      </Flex>
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>columnGap 200, rowGap 800</TextSmallStrong>
        <Grid {...args} gap={undefined} columnGap="200" rowGap="800" />
      </Flex>
    </Flex>
  ),
};

/** `flow` decides how items without a fixed place are filled in: across the rows (default) or down the columns. Same six items, different order. */
export const Flow: Story = {
  args: { columns: "repeat(3, 1fr)", rows: "repeat(2, auto)" },
  render: (args) => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      {(["row", "column"] as const).map((flow) => (
        <Flex key={flow} direction="column" gap="200" alignSecondary="stretch">
          <TextSmallStrong>flow {flow}</TextSmallStrong>
          <Grid {...args} flow={flow}>
            {Array.from({ length: 6 }, (_, i) => (
              <GridItem key={i}>{renderChild(`Item ${i + 1}`)}</GridItem>
            ))}
          </Grid>
        </Flex>
      ))}
    </Flex>
  ),
};

/** `justifyItems` places each item across its cell, `alignItems` up and down it. `stretch` (the default) fills the cell; the others shrink items to their content. Rows are 120px high so the difference shows. */
export const Alignment: Story = {
  args: { columns: "repeat(3, 1fr)", rows: "120px" },
  render: (args) => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      {(["start", "center", "end", "stretch"] as const).map((value) => (
        <Flex key={value} direction="column" gap="200" alignSecondary="stretch">
          <TextSmallStrong>
            justifyItems {value}, alignItems {value}
          </TextSmallStrong>
          <Grid {...args} justifyItems={value} alignItems={value}>
            <GridItem>{renderChild("One")}</GridItem>
            <GridItem>{renderChild("Two")}</GridItem>
            <GridItem>{renderChild("Three")}</GridItem>
          </Grid>
        </Flex>
      ))}
    </Flex>
  ),
};
