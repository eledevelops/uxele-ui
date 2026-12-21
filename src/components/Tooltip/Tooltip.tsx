import { cloneElement, useEffect, useId, useState, type ReactElement, type ReactNode } from "react";
import { cn } from "../../lib/cn";

/** The ARIA props Tooltip adds to its trigger. */
type TriggerProps = {
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
};

export type TooltipProps = {
  /** The tooltip text. */
  label: ReactNode;
  /** The trigger: one focusable element (a button, a link, or an icon with `tabIndex={0}`). */
  children: ReactElement<TriggerProps>;
  /**
   * - `"description"` (default): extra info for a trigger that already has a name.
   * - `"label"`: the tooltip IS the trigger's name. Use it for icon-only triggers.
   */
  kind?: "description" | "label";
  /** Which side of the trigger it opens on. */
  placement?: "top" | "bottom";
  /** Extra classes for the tooltip box. */
  className?: string;
};

// Same look and motion as uxeledev's Flyout.
const POPUP = [
  // Centered over the trigger, as wide as the text up to max-w-flyout.
  "absolute left-1/2 z-10 w-max max-w-flyout -translate-x-1/2",
  // Fades in and out. `starting:` is the state just before it appears.
  // `transition-discrete` waits for the fade to end before `hidden` removes it.
  "opacity-100 transition-[opacity,display] transition-discrete duration-slow ease-out",
  "starting:opacity-0 [&[hidden]]:opacity-0",
].join(" ");

// The padding is the gap to the trigger. It belongs to the tooltip, so the mouse can cross it.
const PLACEMENTS = {
  top: { popup: "bottom-full pb-2", arrow: "bottom-px" },
  bottom: { popup: "top-full pt-2", arrow: "top-px rotate-180" },
};

/**
 * A short label that shows on hover and keyboard focus (WCAG 1.4.13: hoverable, dismissible with Escape, persistent).
 *
 * The `coral-100` border is decorative: the text and background carry the meaning, so it doesn't need 3:1 contrast.
 */
export function Tooltip({ label, children, kind = "description", placement = "top", className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  // WCAG 1.4.13 "dismissible": Escape hides it without moving focus.
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  // Point the trigger at the tooltip. Keep any description the trigger already had.
  const trigger = cloneElement(
    children,
    kind === "label"
      ? { "aria-labelledby": id }
      : { "aria-describedby": [children.props["aria-describedby"], id].filter(Boolean).join(" ") },
  );

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}>
      {trigger}
      {/* Always in the page, so the trigger can point to it. `hidden` keeps it invisible when closed. */}
      <span id={id} role="tooltip" hidden={!open} className={cn(POPUP, PLACEMENTS[placement].popup)}>
        <span
          className={cn(
            "block rounded-lg border border-coral-100 bg-background px-4 py-3 text-caption text-foreground",
            className,
          )}>
          {label}
        </span>
        {/* The little arrow. Decorative, so screen readers skip it. */}
        <svg
          aria-hidden="true"
          width="16.7071"
          height="8.85355"
          viewBox="0 0 16.7071 8.85355"
          className={cn("absolute left-1/2 -translate-x-1/2", PLACEMENTS[placement].arrow)}>
          <path
            d="M0.353553 0.353553L8.35355 8.35355L16.3536 0.353553"
            strokeLinejoin="round"
            className="fill-(--background-color-background) stroke-coral-100"
          />
        </svg>
      </span>
    </span>
  );
}
