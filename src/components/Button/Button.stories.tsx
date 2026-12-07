import preview from "../../../.storybook/preview";
import { Button } from "./Button";

const meta = preview.meta({
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: { children: "Button Text" },
});

export const Default = meta.story({});

export const Gradient = meta.story({
  args: { variant: "gradient" },
});

export const Large = meta.story({
  args: { size: "lg" },
});

export const Disabled = meta.story({
  args: { disabled: true },
});

export const Loading = meta.story({
  args: { loading: true, children: "Sending..." },
});

export const LongLabel = meta.story({
  args: { children: "Tell me about your project" },
});
