import type { ComponentProps } from "react";
import { FieldShell } from "./FieldShell";
import { useField, type FieldBaseProps } from "./useField";
import { cn } from "../../lib/cn";

export type TextInputProps = Omit<ComponentProps<"input">, "id"> & FieldBaseProps;

/**
 * A labelled single-line text field with error and valid states.
 * Every other native input prop (`name`, `type`, `value`, `onChange`, `placeholder`…) reaches the `<input>`.
 *
 * @example
 * <TextInput label="Email" type="email" name="email" error={errors.email} />
 */
export function TextInput({
  id,
  label,
  error,
  valid,
  validMessage = "Looks good!",
  "aria-describedby": describedBy,
  className = "",
  ...props
}: TextInputProps) {
  const field = useField({ id, error, valid, describedBy });

  return (
    <FieldShell
      label={label}
      inputId={field.inputId}
      error={error}
      errorId={field.errorId}
      isValid={field.isValid}
      validId={field.validId}
      validMessage={validMessage}
      disabled={props.disabled}>
      <input {...field.controlProps} className={cn(field.controlClass, className)} {...props} />
    </FieldShell>
  );
}
