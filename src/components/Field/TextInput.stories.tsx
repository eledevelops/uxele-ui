import preview from "../../../.storybook/preview";
import { TextInput } from "./TextInput";

const meta = preview.meta({
  title: "Components/TextInput",
  component: TextInput,
  tags: ["autodocs"],
  args: { label: "Email", placeholder: "you@example.com" },
});

export const Default = meta.story({});

export const Filled = meta.story({
  args: { defaultValue: "hello@uxele.dev" },
});

export const WithError = meta.story({
  args: { error: "Please enter a valid email" },
});

export const Valid = meta.story({
  args: { valid: true },
});

export const Disabled = meta.story({
  args: { disabled: true },
});
