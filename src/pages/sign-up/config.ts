import type { TextFieldProps } from "../../components/text-field";
import type { ButtonProps } from "../../components/button";

export const SIGN_UP_FIELDS: TextFieldProps[] = [
  {
    id: "email",
    name: "email",
    label: "Почта",
    placeholder: "Введите адрес электронной почты",
    type: "email",
    variant: "underlined",
  },
  {
    id: "login",
    name: "login",
    label: "Логин",
    placeholder: "Введите логин",
    variant: "underlined",
  },
  {
    id: "firstName",
    name: "first_name",
    label: "Имя",
    placeholder: "Введите имя",
    variant: "underlined",
  },
  {
    id: "secondName",
    name: "second_name",
    label: "Фамилия",
    placeholder: "Введите фамилию",
    variant: "underlined",
  },
  {
    id: "phone",
    name: "phone",
    label: "Телефон",
    placeholder: "Введите номер телефона",
    variant: "underlined",
  },
  {
    id: "password",
    name: "password",
    placeholder: "Введите пароль",
    type: "password",
    label: "Пароль",
    variant: "underlined",
  },
  {
    id: "passwordRepeat",
    name: "password_repeat",
    placeholder: "Введите пароль",
    label: "Пароль (еще раз)",
    type: "password",
    variant: "underlined",
  },
];

export const SIGN_UP_ACTIONS: ButtonProps[] = [
  {
    text: "Зарегистрироваться",
    variant: "contained",
    fullWidth: true,
    type: "submit",
  },
  {
    text: "Войти",
    fullWidth: true,
    href: "/sign-in",
  },
];
