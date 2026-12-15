import preview from "../../.storybook/preview";
import { Button } from "../components/Button/Button";
import { TextArea } from "../components/Field/TextArea";
import { TextInput } from "../components/Field/TextInput";

// Examples: library components used together. Not a component, not exported from src/index.ts.
const meta = preview.meta({
  title: "Examples/Form",
});

// A contact form. preventDefault stops the submit from reloading the Storybook preview.
export const Contact = meta.story({
  render: () => (
    <form className="flex flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
      <TextInput label="Email" type="email" name="email" placeholder="you@example.com" />
      <TextArea label="Message" name="message" rows={5} placeholder="Tell me about your project" />
      <Button type="submit" variant="gradient" className="self-start">
        Send
      </Button>
    </form>
  ),
});
