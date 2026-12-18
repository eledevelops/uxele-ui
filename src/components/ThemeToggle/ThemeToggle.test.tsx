import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { ThemeToggle } from "./ThemeToggle";
import { axe } from "vitest-axe";

describe("ThemeToggle", () => {
  test("it's a button name Dark mode ", () => {
    render(<ThemeToggle isDark onToggle={() => {}} />);
    const button = screen.getByRole("button", { name: "Dark mode" });
    expect(button).toHaveAccessibleName("Dark mode");
  });
  test("aria-pressed is false when isDark is false", () => {
    render(<ThemeToggle isDark={false} onToggle={() => {}} />);
    const button = screen.getByRole("button", { name: "Dark mode" });
    expect(button).toHaveAttribute("aria-pressed", "false");
  });
  test("aria-pressed is true when isDark is true", () => {
    render(<ThemeToggle isDark={true} onToggle={() => {}} />);
    const button = screen.getByRole("button", { name: "Dark mode" });
    expect(button).toHaveAttribute("aria-pressed", "true");
  });
  test("a click calls onToggle once", async () => {
    const onToggle = vi.fn();
    render(<ThemeToggle isDark={true} onToggle={onToggle} />);
    await userEvent.click(screen.getByRole("button"));
    expect(onToggle).toHaveBeenCalledOnce();
  });
  test("a className override wins", () => {
    render(<ThemeToggle isDark={true} onToggle={() => {}} className="size-10" />);
    expect(screen.getByRole("button")).toHaveClass("size-10");
    expect(screen.getByRole("button")).not.toHaveClass("size-8");
  });
  test("it has no violations", async () => {
    const { container } = render(<ThemeToggle isDark onToggle={() => {}} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
