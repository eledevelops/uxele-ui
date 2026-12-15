import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { TextInput } from "./TextInput";
import { axe } from "vitest-axe";

describe("TextInput", () => {
  test("is label linked to input", () => {
    render(<TextInput label="Email" />);
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  test("typing changes the value", async () => {
    const user = userEvent.setup();
    render(<TextInput label="Email" />);
    const box = screen.getByLabelText("Email");

    await user.type(box, "hello@uxele.dev");

    expect(box).toHaveValue("hello@uxele.dev");
  });

  test("an error marks the input invalid and describes it", () => {
    render(<TextInput label="Email" error="Please enter a valid email" />);
    const input = screen.getByLabelText("Email");

    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Error: Please enter a valid email");
  });

  test("valid describes the input and isn't invalid", () => {
    render(<TextInput label="Email" valid />);
    const input = screen.getByLabelText("Email");

    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input).toHaveAccessibleDescription("Looks good!");
  });

  test("props reach the input", () => {
    render(<TextInput label="Email" name="email" type="email" placeholder="you@example.com" />);
    const input = screen.getByLabelText("Email");
    expect(input).toHaveAttribute("name", "email");
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("placeholder", "you@example.com");
  });

  test("shows a custom valid message as the description", () => {
    render(<TextInput label="Email" valid validMessage="Email is available" />);
    const input = screen.getByLabelText("Email");

    expect(input).toHaveAccessibleDescription("Email is available");
  });

  test("dims the label when disabled", () => {
    render(<TextInput label="Email" disabled />);

    expect(screen.getByText("Email")).toHaveClass("text-disabled");
  });

  test("uses a passed id and keeps the label linked", () => {
    render(<TextInput label="Email" id="email" />);
    const input = screen.getByLabelText("Email");

    expect(input).toHaveAttribute("id", "email");
  });

  test("keeps the consumer's aria-describedby next to the error", () => {
    render(
      <>
        <TextInput label="Password" aria-describedby="pw-hint" error="Too short" />
        <p id="pw-hint">At least 8 characters</p>
      </>,
    );
    const input = screen.getByLabelText("Password");

    expect(input).toHaveAccessibleDescription("At least 8 characters Error: Too short");
  });

  test("has no axe violations with default", async () => {
    const result = render(<TextInput label="Email" />);
    const container = result.container;
    expect(await axe(container)).toHaveNoViolations();
  });

  test("has no axe violations with error", async () => {
    const result = render(<TextInput label="Email" error="Please enter a valid email" />);
    const container = result.container;
    expect(await axe(container)).toHaveNoViolations();
  });

  test("has no axe violations with valid", async () => {
    const result = render(<TextInput label="Email" valid />);
    const container = result.container;
    expect(await axe(container)).toHaveNoViolations();
  });

  test("text input override", () => {
    render(<TextInput label="Email" className="pl-2" />);
    const input = screen.getByLabelText("Email");

    expect(input).toHaveClass("pl-2");
    expect(input).not.toHaveClass("pl-4");
  });
});
