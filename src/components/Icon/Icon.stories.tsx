import preview from "../../../.storybook/preview";
import { Icon } from "./Icon";
import moon from "./stories-assets/moon.svg";
import linkedin from "./stories-assets/linkedin.svg";
import mail from "./stories-assets/mail.svg";

const meta = preview.meta({
  title: "Components/Icon",
  component: Icon,
  tags: ["autodocs"],
  args: { src: moon, className: "size-6" },
});

export const Default = meta.story({});

export const Colored = meta.story({
  args: { className: "size-6 text-accent" },
});

export const WithLabel = meta.story({
  args: { src: linkedin, label: "LinkedIn" },
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex items-center gap-4">
      <Icon src={moon} className="size-4" />
      <Icon src={linkedin} className="size-6" />
      <Icon src={mail} className="size-10" />
    </div>
  ),
});
