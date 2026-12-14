import type { FieldName } from "../utils/validator";

export interface FormView {
  setFieldError(name: FieldName, error: string, value: string): void;
  setErrors(
    errors: Partial<Record<FieldName, string>>,
    values: Partial<Record<FieldName, string>>,
  ): void;
}
