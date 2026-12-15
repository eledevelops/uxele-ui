import type { ComponentProps } from "react";
import { FieldShell } from "./FieldShell";
import { useField, type FieldBaseProps } from "./useField";

export type TextInputProps = Omit<ComponentProps<"input">, "id"> & FieldBaseProps;

/**
 * A labelled single-line text field with error and valid states.
 * Every other native input prop (`name`, `type`, `value`, `onChange`, `placeholder`…) reaches the `<input>`.
 *
 * @example
 * <TextInput label="Email" type="email" name="email" error={errors.email} />
 */
export function TextInput({ id, label, error, valid, className = "", ...props }: TextInputProps) {
  const field = useField({ id, error, valid });

  return (
    <FieldShell
      label={label}
      inputId={field.inputId}
      error={error}
      errorId={field.errorId}
      isValid={field.isValid}
      validId={field.validId}
    >
      <input {...field.controlProps} className={`${field.controlClass} ${className}`} {...props} />
    </FieldShell>
  );
}
