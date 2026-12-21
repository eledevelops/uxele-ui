import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { axe } from "vitest-axe";
import { Tooltip } from "./Tooltip";

describe("Tooltip", () => {
  test("is hidden at first, and hover shows it", async () => {
    render(
      <Tooltip label="Saves a draft">
        <button>Save</button>
      </Tooltip>,
    );
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();

    await userEvent.hover(screen.getByRole("button"));
    expect(screen.getByRole("tooltip")).toHaveTextContent("Saves a draft");
  });

  test("stays open when the mouse moves onto it, and closes when the mouse leaves", async () => {
    render(
      <Tooltip label="Saves a draft">
        <button>Save</button>
      </Tooltip>,
    );
    await userEvent.hover(screen.getByRole("button"));
    await userEvent.hover(screen.getByRole("tooltip"));
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    await userEvent.unhover(screen.getByRole("tooltip"));
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  test("focus shows it, and blur hides it", async () => {
    render(
      <Tooltip label="Saves a draft">
        <button>Save</button>
      </Tooltip>,
    );
    await userEvent.tab();
    expect(screen.getByRole("tooltip")).toBeInTheDocument();

    await userEvent.tab();
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  test("Escape hides it, and focus stays on the trigger", async () => {
    render(
      <Tooltip label="Saves a draft">
        <button>Save</button>
      </Tooltip>,
    );
    await userEvent.tab();
    await userEvent.keyboard("{Escape}");

    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    expect(screen.getByRole("button")).toHaveFocus();
  });

  test('kind="description" (default): the tooltip describes the trigger', () => {
    render(
      <Tooltip label="Saves a draft">
        <button>Save</button>
      </Tooltip>,
    );
    const button = screen.getByRole("button");
    expect(button).toHaveAccessibleName("Save");
    expect(button).toHaveAccessibleDescription("Saves a draft");
  });

  test("keeps a description the trigger already had", () => {
    render(
      <>
        <p id="hint">Ctrl+S</p>
        <Tooltip label="Saves a draft">
          <button aria-describedby="hint">Save</button>
        </Tooltip>
      </>,
    );
    expect(screen.getByRole("button")).toHaveAccessibleDescription("Ctrl+S Saves a draft");
  });

  test('kind="label": the tooltip names the trigger', () => {
    render(
      <Tooltip label="React" kind="label">
        {/* No alt, so the name can only come from the tooltip. */}
        <img src="react.svg" tabIndex={0} />
      </Tooltip>,
    );
    expect(screen.getByRole("img")).toHaveAccessibleName("React");
  });

  test("has no axe violations when open", async () => {
    const { container } = render(
      <Tooltip label="Saves a draft">
        <button>Save</button>
      </Tooltip>,
    );
    await userEvent.tab();
    expect(await axe(container)).toHaveNoViolations();
  });
});
