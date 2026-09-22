import type { Meta, StoryObj } from "@storybook/react";
import { Flex, FlexItem } from "layout";
import { TextSmallStrong } from "primitives";

const renderChild = (text: string, key?: number) => (
  <div
    key={key}
    style={{
      display: "grid",
      placeItems: "center",
      padding: "0.5rem 1rem",
      background: "var(--sds-color-background-brand-default)",
      color: "var(--sds-color-text-brand-on-brand)",
    }}
  >
    {text}
  </div>
);

/**
 * Flex places its children in a row or a column with an even `gap` between them. `alignPrimary`
 * spreads them along the direction, `alignSecondary` lines them up across it. With `type`
 * set to `quarter`, `third` or `half` the row becomes a column grid and each `FlexItem` takes a
 * named share of it (`minor`, `major`, `half`, `full`); `container` centres the row and caps it at
 * the page width. Use Grid for layouts with named areas or spans, Section for the full-width band
 * a Flex usually sits in, and Panel when you want a wrapping container without setting it up.
 */
const meta: Meta<typeof Flex> = {
  component: Flex,
  subcomponents: { FlexItem },
  title: "SDS Layout/Flex",
  parameters: { layout: "padded" },
  args: {
    alignPrimary: "start",
    alignSecondary: "start",
    direction: "row",
    gap: "300",
    type: "auto",
    container: false,
    wrap: false,
    children: (
      <>
        {renderChild("One")}
        {renderChild("Two")}
        {renderChild("Three")}
      </>
    ),
  },
  argTypes: {
    alignPrimary: {
      control: "select",
      options: ["start", "end", "center", "stretch", "space-between"],
    },
    alignSecondary: {
      control: "select",
      options: ["start", "end", "center", "stretch", "space-between"],
    },
    direction: {
      control: "select",
      options: ["row", "row-reverse", "column", "column-reverse"],
    },
    gap: {
      control: "select",
      options: ["100", "200", "300", "400", "600", "800", "1200", "1600"],
    },
    type: { control: "select", options: ["quarter", "third", "half", "auto"] },
    container: { control: "boolean" },
    wrap: { control: "boolean" },
    children: { control: false },
  },
};
export default meta;
type Story = StoryObj<typeof Flex>;

/** Every prop as a control, with three boxes to move around. Start here to try combinations. */
export const Playground: Story = {};

/** The three column grids. `FlexItem` sizes are shares of the type: in `quarter` a `minor` is one column and a `major` three, in `third` one and two, in `half` both are one of two. */
export const Types: Story = {
  render: () => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>quarter</TextSmallStrong>
        <Flex type="quarter" gap="300" wrap>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="major">{renderChild("major")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
        </Flex>
      </Flex>
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>third</TextSmallStrong>
        <Flex type="third" gap="300" wrap>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="major">{renderChild("major")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
        </Flex>
      </Flex>
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>half</TextSmallStrong>
        <Flex type="half" gap="300" wrap>
          <FlexItem size="half">{renderChild("half")}</FlexItem>
          <FlexItem size="half">{renderChild("half")}</FlexItem>
        </Flex>
      </Flex>
    </Flex>
  ),
};

/** `direction` sets the axis and the order. The reverse values keep the source order for screen readers and only flip what is shown. */
export const Direction: Story = {
  render: (args) => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      {(["row", "row-reverse", "column", "column-reverse"] as const).map(
        (direction) => (
          <Flex
            key={direction}
            direction="column"
            gap="200"
            alignSecondary="stretch"
          >
            <TextSmallStrong>{direction}</TextSmallStrong>
            <Flex {...args} direction={direction} />
          </Flex>
        ),
      )}
    </Flex>
  ),
};

/** `alignPrimary` spreads children along the direction. `stretch` makes them grow to fill the row; `space-between` pushes the first and last to the edges. */
export const AlignPrimary: Story = {
  render: (args) => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      {(["start", "end", "center", "stretch", "space-between"] as const).map(
        (alignPrimary) => (
          <Flex
            key={alignPrimary}
            direction="column"
            gap="200"
            alignSecondary="stretch"
          >
            <TextSmallStrong>{alignPrimary}</TextSmallStrong>
            <Flex {...args} alignPrimary={alignPrimary} />
          </Flex>
        ),
      )}
    </Flex>
  ),
};

/** `alignSecondary` lines children up across the direction, here inside a row with a fixed height. `space-between` is accepted by the type but has no effect on this axis. */
export const AlignSecondary: Story = {
  render: (args) => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      {(["start", "end", "center", "stretch", "space-between"] as const).map(
        (alignSecondary) => (
          <Flex
            key={alignSecondary}
            direction="column"
            gap="200"
            alignSecondary="stretch"
          >
            <TextSmallStrong>{alignSecondary}</TextSmallStrong>
            <Flex
              {...args}
              alignSecondary={alignSecondary}
              style={{ minHeight: 120 }}
            />
          </Flex>
        ),
      )}
    </Flex>
  ),
};

/** All eight `gap` steps, from the tightest to the widest. Without `gap` the children touch. */
export const Gap: Story = {
  render: (args) => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      {(["100", "200", "300", "400", "600", "800", "1200", "1600"] as const).map(
        (gap) => (
          <Flex key={gap} direction="column" gap="200" alignSecondary="stretch">
            <TextSmallStrong>gap {gap}</TextSmallStrong>
            <Flex {...args} gap={gap} />
          </Flex>
        ),
      )}
    </Flex>
  ),
};

/** `wrap` lets children flow onto the next line when the row is full. Without it they squeeze into one line. Both rows use `type="quarter"` so every child wants a quarter of the width. */
export const Wrap: Story = {
  render: () => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>wrap</TextSmallStrong>
        <Flex type="quarter" gap="300" wrap>
          {Array.from({ length: 8 }, (_, i) => renderChild(`Item ${i + 1}`, i))}
        </Flex>
      </Flex>
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>no wrap</TextSmallStrong>
        <Flex type="quarter" gap="300">
          {Array.from({ length: 8 }, (_, i) => renderChild(`Item ${i + 1}`, i))}
        </Flex>
      </Flex>
    </Flex>
  ),
};

/** `FlexItem` sizes inside a `quarter` grid: `full` takes the row, `major` three columns, `half` two, `minor` one, and `fill` grows into whatever is left. In an `auto` Flex only `fill` has an effect. */
export const FlexItemSizes: Story = {
  render: () => (
    <Flex direction="column" gap="600" alignSecondary="stretch">
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>quarter</TextSmallStrong>
        <Flex type="quarter" gap="300" wrap>
          <FlexItem size="full">{renderChild("full")}</FlexItem>
          <FlexItem size="major">{renderChild("major")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="half">{renderChild("half")}</FlexItem>
          <FlexItem size="half">{renderChild("half")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="minor">{renderChild("minor")}</FlexItem>
          <FlexItem size="fill">{renderChild("fill")}</FlexItem>
        </Flex>
      </Flex>
      <Flex direction="column" gap="200" alignSecondary="stretch">
        <TextSmallStrong>auto</TextSmallStrong>
        <Flex gap="300">
          <FlexItem>{renderChild("default")}</FlexItem>
          <FlexItem size="fill">{renderChild("fill")}</FlexItem>
          <FlexItem>{renderChild("default")}</FlexItem>
        </Flex>
      </Flex>
    </Flex>
  ),
};

/** `container` centres the Flex and caps it at the page's maximum width. Use it for the content row inside a Section. */
export const Container: Story = {
  args: { container: true, alignPrimary: "space-between" },
};
