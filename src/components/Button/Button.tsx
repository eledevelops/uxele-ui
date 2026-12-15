import type { ComponentProps, MouseEvent } from "react";
import { cn } from "../../lib/cn";

export type ButtonProps = ComponentProps<"button"> & {
  /** Visual style: `solid` (black, coral on hover) or `gradient` (coral call to action). */
  variant?: "solid" | "gradient";
  /** Padding size. `md` matches Figma. */
  size?: "md" | "lg";
  /** Shows a spinner, sets `aria-busy`, and ignores clicks. The button stays focusable. */
  loading?: boolean;
};

const sizes = {
  md: "px-6 py-3",
  lg: "px-8 py-4",
};

export function Button({
  variant = "solid",
  size = "md",
  loading = false,
  type = "button",
  disabled = false,
  className = "",
  onClick,
  children,
  ...props
}: ButtonProps) {
  const interactive = !disabled && !loading;

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  const look = disabled
    ? "border-ring bg-muted text-disabled cursor-not-allowed"
    : variant === "gradient"
      ? "bg-linear-to-r from-coral-500 to-coral-700 text-background"
      : "bg-button text-on-button";

  const solidStates = interactive && variant === "solid" ? "hover:bg-button-hover active:bg-button-pressed" : "";

  const shadow = interactive ? "hover:shadow-button" : "";

  const classes = cn(
    "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden",
    "rounded-lg border border-transparent text-meta-bold whitespace-nowrap",
    "transition duration-base",
    sizes[size],
    look,
    solidStates,
    shadow,
    className,
  );

  return (
    <button
      type={type}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      className={classes}
      onClick={handleClick}
      {...props}>
      {interactive && variant === "gradient" && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-coral-600 to-coral-800 opacity-0 transition-opacity duration-base group-hover:opacity-100"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-r from-coral-700 to-coral-900 opacity-0 transition-opacity duration-fast group-active:opacity-100"
          />
        </>
      )}
      {loading && (
        <span
          aria-hidden="true"
          className="size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin"
        />
      )}
      {children}
    </button>
  );
}
