import type { ReactNode } from "react";
import { Icon } from "../Icon/Icon";
import validIcon from "./field-valid.svg";

// Fades in when it appears (CSS @starting-style). Reduced motion: theme.css makes it instant.
const FADE_IN = "transition-opacity duration-base ease-out starting:opacity-0";

type FieldShellProps = {
  label: string;
  inputId: string;
  error?: string;
  errorId: string;
  isValid: boolean;
  validId: string;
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
  multiline = false,
  children,
}: FieldShellProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-body">
        {label}
      </label>
      <div className="relative">
        {children}
        {isValid && (
          <Icon
            src={validIcon}
            className={`pointer-events-none absolute right-4 size-5 text-success ${multiline ? "top-3 mt-half" : "top-1/2 -translate-y-1/2"} ${FADE_IN}`}
          />
        )}
      </div>
      {error && (
        <p id={errorId} className="text-caption text-error">
          {error}
        </p>
      )}
      {isValid && (
        <p id={validId} className={`text-caption text-success ${FADE_IN}`}>
          Looks good!
        </p>
      )}
    </div>
  );
}
