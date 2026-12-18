import { useRef } from "react";
//import type { ComponentProps, MouseEvent } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "../Icon/Icon";
import sun from "./sun.svg";
import moon from "./moon.svg";

export type ThemeToggleProps = {
  /** True when dark mode is on. The parent owns this state. */
  isDark: boolean;
  /** Called when the button is clicked. The parent flips its state here. */
  onToggle: () => void;
  /** Extra classes for the button. They override the defaults. */
  className?: string;
};

const ICON = "col-start-1 row-start-1 size-5 transition-opacity duration-slow ease-out";
export function ThemeToggle({ isDark, onToggle, className }: ThemeToggleProps) {
  const glowRef = useRef<HTMLSpanElement>(null);

  function handleClick() {
    onToggle();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    glowRef.current?.animate(
      [
        { opacity: 1, transform: "scale(0.6)" },
        { opacity: 0, transform: "scale(1.6)" },
      ],
      { duration: 900, easing: "ease-out" },
    );
  }
  return (
    <button
      onClick={handleClick}
      aria-label="Dark mode"
      aria-pressed={isDark}
      type="button"
      className={cn(
        "grid place-items-center relative size-8 text-foreground hover:text-accent rounded-full transition-colors",
        className,
      )}>
      <span
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-coral-400/30 opacity-0 shadow-[0_0_16px_6px] shadow-coral-400/60"></span>
      <Icon src={moon} className={cn(ICON, "dark:opacity-0")} />
      <Icon src={sun} className={cn(ICON, "opacity-0 dark:opacity-100")} />
    </button>
  );
}
