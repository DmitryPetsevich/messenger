import type { TextFieldProps } from "../../components/text-field";
import type { ButtonProps } from "../../components/button";

export const SIGN_IN_FIELDS: TextFieldProps[] = [
  {
    id: "login",
    name: "login",
    label: "Логин",
    placeholder: "Введите логин",
    variant: "underlined",
  },
  {
    id: "password",
    name: "password",
    type: "password",
    label: "Пароль",
    placeholder: "Введите пароль",
    variant: "underlined",
  },
];

export const SIGN_IN_ACTIONS: ButtonProps[] = [
  {
    text: "Авторизоваться",
    variant: "contained",
    fullWidth: true,
    type: "submit",
  },
  {
    text: "Нет аккаунта?",
    fullWidth: true,
    href: "/sign-up",
  },
];
