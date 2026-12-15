import type { ComponentProps } from "react";
import { FieldShell } from "./FieldShell";
import { useField, type FieldBaseProps } from "./useField";

export type TextAreaProps = Omit<ComponentProps<"textarea">, "id"> & FieldBaseProps;

/**
 * A labelled multi-line text field with error and valid states. No resize handle.
 * Every other native textarea prop (`name`, `rows`, `value`, `onChange`, `placeholder`…) reaches the `<textarea>`.
 *
 * @example
 * <TextArea label="Message" name="message" rows={5} />
 */
export function TextArea({ id, label, error, valid, className = "", ...props }: TextAreaProps) {
  const field = useField({ id, error, valid });

  return (
    <FieldShell
      label={label}
      inputId={field.inputId}
      error={error}
      errorId={field.errorId}
      isValid={field.isValid}
      validId={field.validId}
      multiline
    >
      <textarea
        {...field.controlProps}
        className={`${field.controlClass} resize-none ${className}`}
        {...props}
      />
    </FieldShell>
  );
}
