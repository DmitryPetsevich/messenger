import type { FieldName, ValidationRule } from "./types";

const passwordRule: ValidationRule = {
  required: true,
  min: 8,
  max: 40,
  pattern: /^(?=.*[A-Z])(?=.*\d)\S+$/,
  errorMessage: "Минимум одна заглавная буква и одна цифра, без пробелов",
};

// При составлении регулярных выражений пользовался подсказками ИИ
export const RULES: Partial<Record<FieldName, ValidationRule>> = {
  first_name: {
    required: true,
    pattern: /^[А-ЯЁA-Z][а-яёa-zA-ZА-ЯЁ-]*$/,
    errorMessage: "Первая буква заглавная, только буквы и дефис",
  },
  second_name: {
    required: true,
    pattern: /^[А-ЯЁA-Z][а-яёa-zA-ZА-ЯЁ-]*$/,
    errorMessage: "Первая буква заглавная, только буквы и дефис",
  },
  login: {
    required: true,
    min: 3,
    max: 20,
    pattern: /^(?!\d+$)[a-zA-Z0-9_-]+$/,
    errorMessage: "Латиница, цифры (не только цифры), дефис или подчёркивание",
  },
  email: {
    required: true,
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z]+\.[a-zA-Z]{2,}$/,
    errorMessage: "Некорректный формат email",
  },
  password: passwordRule,
  oldPassword: passwordRule,
  newPassword: passwordRule,
  password_repeat: passwordRule,
  display_name: {
    required: true,
  },
  phone: {
    required: true,
    min: 10,
    max: 15,
    pattern: /^\+?\d+$/,
    errorMessage: "Только цифры, может начинаться с плюса",
  },
  message: {
    required: true,
  },
};
