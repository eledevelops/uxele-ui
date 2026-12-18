import { useId } from "react";
import { cn } from "../../lib/cn";

/** Props shared by TextInput and TextArea. */
export type FieldBaseProps = {
  /** Visible label. Required: it is also the field's accessible name. */
  label: string;
  /** Optional id for the control. Without one, the field generates its own. */
  id?: string;
  /** Error message. Shows in red and marks the field invalid. */
  error?: string;
  /** Shows a checkmark and `validMessage`. Ignored while `error` is set. */
  valid?: boolean;
  /** Text shown under a valid field. Default: "Looks good!". */
  validMessage?: string;
};

// Shared look of the input and the textarea.
// Focus: coral/500 border + 1px inset ring (2px total, text never shifts). See DECISIONS 2026-12-11.
const CONTROL_CLASS =
  "block w-full rounded-lg border bg-background py-3 pr-10 pl-4 text-body text-foreground transition-[border-color,box-shadow] duration-base ease-out placeholder:text-muted-foreground focus:border-coral-500 focus:ring-1 focus:ring-coral-500 focus:ring-inset focus:outline-none disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-disabled disabled:placeholder:text-disabled";

/** Joins ids with spaces, skipping empty ones. Nothing left → undefined, so React drops the attribute. */
function joinIds(...ids: (string | undefined)[]) {
  return ids.filter(Boolean).join(" ") || undefined;
}

/** Shared logic for TextInput and TextArea: ids, ARIA attributes and state classes. */
export function useField({
  id,
  error,
  valid,
  describedBy,
}: Pick<FieldBaseProps, "id" | "error" | "valid"> & {
  /** The consumer's own `aria-describedby` ids, kept before the field's message id. */
  describedBy?: string;
}) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const validId = `${inputId}-valid`;

  // An error always wins: a wrong value shouldn't also look "good".
  const isValid = !error && Boolean(valid);

  const stateClass = error
    ? "border-error ring-1 ring-(--border-color-error) ring-inset"
    : isValid
      ? "border-success ring-1 ring-(--border-color-success) ring-inset"
      : "border-input";

  return {
    inputId,
    errorId,
    validId,
    isValid,
    /** Spread these onto the input or textarea. */
    controlProps: {
      id: inputId,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": joinIds(describedBy, error ? errorId : isValid ? validId : undefined),
    },
    controlClass: cn([CONTROL_CLASS, stateClass]),
  };
}
