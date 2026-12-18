import preview from "../../../.storybook/preview";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const meta = preview.meta({
  title: "Components/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
});

function ThemeToggleDemo() {
  const [dark, setDark] = useState(false);

  function handleToggle() {
    const newDark = !dark;
    setDark(newDark);
    document.documentElement.classList.toggle("dark", newDark);
  }

  return <ThemeToggle isDark={dark} onToggle={handleToggle} />;
}

export const Default = meta.story({
  render: () => <ThemeToggleDemo />,
});
