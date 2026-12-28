import { RULES } from "./rules";
import type { FieldName } from "./types";

export class Validator {
  private static checkMinLength(value: string, min: number): string {
    if (value.trim().length < min) {
      return `Минимальная длина - ${min} символов`;
    }

    return "";
  }

  private static checkMaxLength(value: string, max: number): string {
    if (value.trim().length > max) {
      return `Максимальная длина - ${max} символов`;
    }

    return "";
  }

  private static checkRequired(value: string): string {
    if (value.trim().length === 0) {
      return `Поле не может быть пустым`;
    }

    return "";
  }

  private static checkPattern(
    value: string,
    pattern: RegExp,
    message?: string,
  ): string {
    if (!pattern.test(value)) {
      return message || "Неверный формат поля";
    }

    return "";
  }

  public static validateField(name: string, value: string): string {
    const rule = RULES[name as FieldName];

    if (!rule) {
      return "";
    }

    if (rule.required) {
      const error = this.checkRequired(value);
      if (error) return error;
    }

    if (rule.min !== undefined) {
      const error = this.checkMinLength(value, rule.min);
      if (error) return error;
    }

    if (rule.max !== undefined) {
      const error = this.checkMaxLength(value, rule.max);
      if (error) return error;
    }

    if (rule.pattern) {
      const error = this.checkPattern(value, rule.pattern, rule.errorMessage);
      if (error) return error;
    }

    return "";
  }

  public static validateForm(
    data: Partial<Record<FieldName, string>>,
  ): Partial<Record<FieldName, string>> {
    const errors: Partial<Record<FieldName, string>> = {};

    (Object.keys(data) as FieldName[]).forEach((name) => {
      const value = data[name] ?? "";
      errors[name] = this.validateField(name, value);
    });

    return errors;
  }
}
