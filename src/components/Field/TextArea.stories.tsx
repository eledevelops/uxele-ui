import preview from "../../../.storybook/preview";
import { TextArea } from "./TextArea";

const meta = preview.meta({
  title: "Components/TextArea",
  component: TextArea,
  tags: ["autodocs"],
  args: { label: "Message", placeholder: "Tell me about your project", rows: 5 },
});

export const Default = meta.story({});

export const WithError = meta.story({
  args: { error: "Please write a message" },
});

export const Valid = meta.story({
  args: { valid: true },
});

export const Disabled = meta.story({
  args: { disabled: true },
});
