import preview from "../../../.storybook/preview";
import { useState } from "react";
import { Dialog, type DialogProps } from "./Dialog";
import { Button } from "../Button/Button";
import { TextInput } from "../Field/TextInput";
import { TextArea } from "../Field/TextArea";

const meta = preview.meta({
  title: "Components/Dialog",
  component: Dialog,
  tags: ["autodocs"],
  // Required props. The demo below replaces `open` and `onClose` with real state.
  args: { open: false, onClose: () => {}, title: "Let's talk", children: null },
});

// The parent: a Button opens the Dialog, and onClose closes it.
function DialogDemo(props: DialogProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog {...props} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

export const Default = meta.story({
  args: {
    children: <p className="text-body text-muted-foreground">Tell me about your project or the role.</p>,
  },
  render: (args) => <DialogDemo {...args} />,
});

export const WithForm = meta.story({
  args: {
    closeOnBackdrop: false,
    closeLabel: "Close contact form",
    children: (
      <form className="flex flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
        <TextInput label="Name" placeholder="Your name" />
        <TextInput label="Email" type="email" placeholder="you@example.com" />
        <TextArea label="Message" placeholder="Tell me about your project" rows={5} />
        <Button type="submit" variant="gradient">
          Send
        </Button>
      </form>
    ),
  },
  render: (args) => <DialogDemo {...args} />,
});

export const Large = meta.story({
  args: {
    size: "lg",
    title: "Case study",
    children: (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 12 }, (_, i) => (
          <p key={i} className="text-body">
            Paragraph {i + 1}. Long content scrolls inside the dialog while the page behind it stays still.
          </p>
        ))}
      </div>
    ),
  },
  render: (args) => <DialogDemo {...args} />,
});
