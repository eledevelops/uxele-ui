import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { TextArea } from "./TextArea";
import { axe } from "vitest-axe";

describe("TextArea", () => {
  test("tag name is textarea", () => {
    render(<TextArea label="Message" />);
    const box = screen.getByLabelText("Message");
    expect(box.tagName).toBe("TEXTAREA");
  });

  test("an error marks the input invalid and describes it", () => {
    render(<TextArea label="Message" error="Tell me about your project" />);
    const box = screen.getByLabelText("Message");
    expect(box).toHaveAttribute("aria-invalid", "true");
    expect(box).toHaveAccessibleDescription("Error: Tell me about your project");
  });

  test("axe has no violations", async () => {
    const result = render(<TextArea label="Message" />);
    expect(await axe(result.container)).toHaveNoViolations();
  });
});
