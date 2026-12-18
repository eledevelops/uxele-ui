import { useEffect, useId, useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon/Icon";
import closeIcon from "./close.svg";

export type DialogProps = {
  /** Whether the dialog is open. The parent owns this state. */
  open: boolean;
  /**
   * Called whenever the dialog closes: Escape, the close button, the backdrop,
   * or the parent setting `open` to false. Set `open` to false here.
   */
  onClose: () => void;
  /** Heading at the top. Also the dialog's accessible name. */
  title: string;
  /** The dialog's content. */
  children: ReactNode;
  /** `md`: contact-form width. `lg`: case-study width, full screen on phones. Default: `md`. */
  size?: "md" | "lg";
  /** Accessible name of the close (X) button, e.g. "Close contact form". Default: "Close". */
  closeLabel?: string;
  /** Close when the backdrop (outside the panel) is clicked. Default: true. */
  closeOnBackdrop?: boolean;
  /** Extra classes for the panel. They override the defaults. */
  className?: string;
};

// Same look and motion as uxeledev's ContactModal and CaseStudy.
const PANEL = [
  "m-auto bg-background text-foreground border border-border shadow-glow",
  // Frosted backdrop
  "backdrop:bg-glass-strong backdrop:backdrop-blur-glass",
  // Panel: fades in and rises 16px. `starting:` is the state just before opening.
  "translate-y-4 opacity-0 transition-[opacity,translate,display,overlay] transition-discrete duration-base ease-out",
  "open:translate-y-0 open:opacity-100 starting:open:translate-y-0 starting:open:opacity-0",
  // Backdrop: fades in, slower than the panel
  "backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-slow",
  "open:backdrop:opacity-100 starting:open:backdrop:opacity-0",
].join(" ");

const SIZES = {
  md: "w-[calc(100%-3rem)] max-w-modal rounded-2xl",
  lg: "h-full max-h-none w-full max-w-none md:h-auto md:max-h-[calc(100dvh-4rem)] md:max-w-case-frame md:rounded-2xl",
};

export function Dialog({
  open,
  onClose,
  title,
  children,
  size = "md",
  closeLabel = "Close",
  closeOnBackdrop = true,
  className,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  // Keep the real <dialog> in sync with the `open` prop.
  useEffect(() => {
    if (open) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [open]);
  // [open] means runs this again only when open changes.

  // A click on the backdrop lands on the <dialog> itself.
  // A click on the content lands on a child, so it's ignored.
  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    if (closeOnBackdrop && event.target === event.currentTarget) {
      dialogRef.current?.close();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={handleClick}
      className={cn(PANEL, SIZES[size], className)}>
      <div className="flex flex-col gap-8 p-6 md:p-8">
        <div className="flex items-start justify-between gap-6">
          <h2 id={titleId} className="text-heading">
            {title}
          </h2>
          <button
            type="button"
            aria-label={closeLabel}
            onClick={() => dialogRef.current?.close()}
            className="flex size-8 shrink-0 items-center justify-center rounded-full text-foreground transition-colors duration-base ease-out hover:text-accent">
            <Icon src={closeIcon} className="size-8" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
