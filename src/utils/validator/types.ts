export type FieldName =
  | "first_name"
  | "second_name"
  | "login"
  | "email"
  | "password"
  | "oldPassword"
  | "newPassword"
  | "password_repeat"
  | "display_name"
  | "phone"
  | "message";

export type ValidationRule = {
  min?: number;
  max?: number;
  required?: boolean;
  pattern?: RegExp;
  errorMessage?: string;
};
