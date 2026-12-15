import { cn } from "../../lib/cn";

export type IconProps = {
  /** This is the source url of the icon to be rendered*/
  src: string;
  /** Accessible name. Without it, the icon is hidden from screen readers. */
  label?: string;
  /** This is to pass additional classes*/
  className?: string;
};

/**
 * Renders an SVG file in the current text color.
 *
 * The SVG is used as a CSS mask: its shape cuts out a box filled with
 * `currentColor`. The color baked into the file doesn't matter, so the icon
 * follows whatever text color its parent has — text-foreground, dark mode,
 * hover:text-accent — with no extra code.
 *
 * Usage:
 *   Decorative (hidden from screen readers):
 *   <Icon src={moon} className="size-5" />
 *
 *   Meaningful (announced as "LinkedIn, image"):
 *   <Icon src={linkedin} label="LinkedIn" className="size-6" />
 */

export function Icon({ src, label, className = "" }: IconProps) {
  return (
    <span
      aria-label={label}
      aria-hidden={label ? undefined : "true"}
      role={label ? "img" : undefined}
      className={cn("inline-block shrink-0 bg-current forced-colors:bg-[CanvasText]", className)}
      style={{
        maskImage: `url("${src}")`,
        maskSize: "contain",
        maskRepeat: "no-repeat",
        maskPosition: "center",
      }}
    />
  );
}
