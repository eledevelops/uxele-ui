import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { Button } from "./Button";
import { createRef } from "react";
import { axe } from "vitest-axe";

describe("Button", () => {
  test("is type=button by default", () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("type", "button");
  });

  test("calls onClick when clicked", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("does not call onClick when disabled", async () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Save
      </Button>,
    );
    await userEvent.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });

  test("loading sets aria-busy and blocks clicks", async () => {
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Save
      </Button>,
    );
    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-busy", "true");
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  test("passes className and extra props to the button", () => {
    render(
      <Button className="mt-4" aria-label="Close">
        ×
      </Button>,
    );
    const button = screen.getByRole("button", { name: "Close" });
    expect(button).toHaveClass("mt-4");
  });

  test("forwards ref to the button element", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Save</Button>);
    expect(ref.current).toBe(screen.getByRole("button"));
  });

  test("has no axe violations", async () => {
    const { container } = render(<Button>Save</Button>);
    expect(await axe(container)).toHaveNoViolations();
  });

  test("className override", () => {
    render(<Button className="px-2">Send</Button>);
    expect(screen.getByRole("button", { name: "Send" })).toHaveClass("px-2");
    expect(screen.getByRole("button", { name: "Send" })).not.toHaveClass("px-6");
  });
});
