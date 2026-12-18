import type { ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import validIcon from "./field-valid.svg";
import { cn } from "../../lib/cn";

// Fades in when it appears (CSS @starting-style). Reduced motion: theme.css makes it instant.
const FADE_IN = "transition-opacity duration-base ease-out starting:opacity-0";

type FieldShellProps = {
  label: string;
  inputId: string;
  error?: string;
  errorId: string;
  isValid: boolean;
  validId: string;
  /** Text shown under a valid field. */
  validMessage: string;
  /** Dims the label to match the disabled control. */
  disabled?: boolean;
  /** Textarea: the checkmark sits on the first line instead of the vertical center. */
  multiline?: boolean;
  /** The input or textarea. */
  children: ReactNode;
};

/** Shared layout for TextInput and TextArea: label, control, checkmark and message. Not exported. */
export function FieldShell({
  label,
  inputId,
  error,
  errorId,
  isValid,
  validId,
  validMessage,
  disabled = false,
  multiline = false,
  children,
}: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className={cn("text-body", disabled && "text-disabled")}>
        {label}
      </label>
      <div className="relative">
        {children}
        {isValid && (
          <Icon
            src={validIcon}
            className={cn(
              "pointer-events-none absolute right-4 size-5 text-success",
              multiline ? "top-3 mt-half" : "top-1/2 -translate-y-1/2",
              FADE_IN,
            )}
          />
        )}
      </div>
      {error && (
        <p id={errorId} className="text-caption text-error">
          {/* Screen readers hear "Error: …" even where aria-invalid isn't announced (VoiceOver + Chrome). */}
          <span className="sr-only">Error:</span> {error}
        </p>
      )}
      {isValid && (
        <p id={validId} className={cn("text-caption text-success", FADE_IN)}>
          {validMessage}
        </p>
      )}
    </div>
  );
}
