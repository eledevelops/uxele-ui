import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test, vi } from "vitest";
import { axe } from "vitest-axe";
import { Dialog } from "./Dialog";

describe("Dialog", () => {
  test("is not in the accessible tree when closed", () => {
    render(
      <Dialog open={false} onClose={() => {}} title="Let's talk">
        Hello
      </Dialog>,
    );
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  test("is named by its title when open", () => {
    render(
      <Dialog open onClose={() => {}} title="Let's talk">
        Hello
      </Dialog>,
    );
    expect(screen.getByRole("dialog", { name: "Let's talk" })).toBeInTheDocument();
  });

  test("the close button calls onClose", async () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Let's talk">
        Hello
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  test("closeLabel names the close button", () => {
    render(
      <Dialog open onClose={() => {}} title="Let's talk" closeLabel="Close contact form">
        Hello
      </Dialog>,
    );
    expect(screen.getByRole("button", { name: "Close contact form" })).toBeInTheDocument();
  });

  test("the native close event (Escape) calls onClose", () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Let's talk">
        Hello
      </Dialog>,
    );
    // jsdom can't press Escape on a dialog, so fire the event the browser would fire.
    fireEvent(screen.getByRole("dialog"), new Event("close"));
    expect(onClose).toHaveBeenCalledOnce();
  });

  test("a backdrop click closes it", async () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Let's talk">
        Hello
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("dialog"));
    expect(onClose).toHaveBeenCalledOnce();
  });

  test("a click on the content doesn't close it", async () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Let's talk">
        Hello
      </Dialog>,
    );
    await userEvent.click(screen.getByText("Hello"));
    expect(onClose).not.toHaveBeenCalled();
  });

  test("closeOnBackdrop={false} keeps it open on a backdrop click", async () => {
    const onClose = vi.fn();
    render(
      <Dialog open onClose={onClose} title="Let's talk" closeOnBackdrop={false}>
        Hello
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("dialog"));
    expect(onClose).not.toHaveBeenCalled();
  });

  test("className override wins", () => {
    render(
      <Dialog open onClose={() => {}} title="Let's talk" className="max-w-none">
        Hello
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog");
    expect(dialog).toHaveClass("max-w-none");
    expect(dialog).not.toHaveClass("max-w-modal");
  });

  test("has no axe violations when open", async () => {
    const { container } = render(
      <Dialog open onClose={() => {}} title="Let's talk">
        Hello
      </Dialog>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
