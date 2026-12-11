import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { axe } from "vitest-axe";
import { Icon } from "./Icon";

describe("Icon", () => {
  test("is hidden from screen readers by default", () => {
    const result = render(<Icon src="moon.svg" />);
    const container = result.container;
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(screen.queryByRole("img")).toBeNull();
  });

  test("is announced with its label", () => {
    render(<Icon src="linkedin.svg" label="LinkedIn" />);
    expect(screen.getByRole("img", { name: "LinkedIn" })).toBeInTheDocument();
  });

  test("passes className to the span", () => {
    const result = render(<Icon src="moon.svg" className="size-6" />);
    const container = result.container;
    expect(container.firstChild).toHaveClass("size-6");
  });

  test("has no axe violations when decorative", async () => {
    const result = render(<Icon src="moon.svg" />);
    const container = result.container;
    expect(await axe(container)).toHaveNoViolations();
  });

  test("has no axe violations with a label", async () => {
    const result = render(<Icon src="linkedIn.svg" label="LinkedIn" />);
    const container = result.container;
    expect(await axe(container)).toHaveNoViolations();
  });
});
