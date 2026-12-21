import preview from "../../../.storybook/preview";
import { Tooltip } from "./Tooltip";
import { Button } from "../Button/Button";
import react from "./stories-assets/react.svg";
import javascript from "./stories-assets/javascript.svg";
import html from "./stories-assets/html.svg";

const meta = preview.meta({
  title: "Components/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
  // Centered, so the tooltip has room above and below.
  parameters: { layout: "centered" },
  args: {
    label: "Saves a draft you can finish later",
    children: <Button>Save</Button>,
  },
});

// The Button already has a name ("Save"). The tooltip adds a description.
export const OnButton = meta.story({});

// Icon-only, like uxeledev's Skills. The tooltip IS the name.
// `tabIndex={0}` makes the icon focusable, so keyboard users can open it too.
export const IconOnly = meta.story({
  args: { kind: "label" },
  render: (args) => (
    <ul className="flex gap-8">
      {[
        { name: "React", src: react },
        { name: "JavaScript", src: javascript },
        { name: "HTML", src: html },
      ].map((icon) => (
        <li key={icon.name}>
          <Tooltip {...args} label={icon.name}>
            <img src={icon.src} alt={icon.name} tabIndex={0} className="size-16" />
          </Tooltip>
        </li>
      ))}
    </ul>
  ),
});

export const Bottom = meta.story({
  args: { placement: "bottom" },
});

// Wraps at max-w-flyout (300px).
export const LongText = meta.story({
  args: {
    label:
      "Saves a draft of your message on this device, so you can close the page and finish it later. Nothing is sent until you press Send.",
  },
});
