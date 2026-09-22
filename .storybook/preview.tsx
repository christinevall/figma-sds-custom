import type { Preview } from "@storybook/react";
import "../src/index.css";
import "../src/theme.css";
import theme from "./theme";

const preview: Preview = {
  parameters: {
    docs: {
      theme: theme,
    },
    // COURSE: sidebar in the order people read a design system, not the alphabet.
    // Group names are renamed in main.tsx (experimental_indexers); the story files keep Figma's titles.
    // Inside a component: Docs first, then Playground, then the stories in file order.
    // A function, not an array, because component titles have two levels (Components/Accordion)
    // or three (Components/Buttons/Button). Storybook copies its source and evaluates it as plain
    // JavaScript, so it must stay self-contained and free of TypeScript annotations.
    options: {
      storySort: (a, b) => {
        const groups = [
          "Getting started",
          "Foundations",
          "Components",
          "Layout",
          "Patterns",
          "Utilities",
          "About SDS",
        ];
        const foundations = ["Colour", "Typography", "Size and effects", "Icons"];
        const group = (t) => {
          const i = groups.indexOf(t.split("/")[0]);
          return i === -1 ? groups.length : i;
        };
        if (group(a.title) !== group(b.title)) return group(a.title) - group(b.title);
        if (a.title !== b.title) {
          if (a.title.startsWith("Foundations/")) {
            return foundations.indexOf(a.title.split("/")[1]) - foundations.indexOf(b.title.split("/")[1]);
          }
          return a.title.localeCompare(b.title, undefined, { numeric: true });
        }
        const rank = (s) =>
          s.type === "docs" ? 0 : s.name === "Playground" ? 1 : 2;
        return rank(a) - rank(b);
      },
    },
  },

  tags: [],
};

export default preview;
