import preview from "../../../.storybook/preview";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const meta = preview.meta({
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  // Required props. The demo below replaces them with real state.
  args: { isDark: false, onToggle: () => {} },
});

type ThemeToggleDemoProps = {
  /** Starting value, taken from the Storybook toolbar theme. */
  initialDark: boolean;
};

function ThemeToggleDemo({ initialDark }: ThemeToggleDemoProps) {
  const [dark, setDark] = useState(initialDark);

  function handleToggle() {
    const newDark = !dark;
    setDark(newDark);
    document.documentElement.classList.toggle("dark", newDark);
  }

  return <ThemeToggle isDark={dark} onToggle={handleToggle} />;
}

export const Default = meta.story({
  // `globals.theme` is the toolbar theme ("light" | "dark").
  // `key` restarts the demo when the toolbar theme changes.
  render: (_args, { globals }) => (
    <ThemeToggleDemo key={globals.theme} initialDark={globals.theme === "dark"} />
  ),
});
