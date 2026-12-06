import { render } from "@testing-library/react";
import { axe } from "vitest-axe";
import { expect, test } from "vitest";

test("a labelled button has no axe violations", async () => {
  const { container } = render(<button type="button">Save</button>);
  expect(await axe(container)).toHaveNoViolations();
});
