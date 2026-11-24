import Handlebars from "handlebars";

import template from "./sign-in.hbs?raw";

const compile = Handlebars.compile(template);

const pageData = {
  formConfig: {
    title: "Вход",
    fields: [
      {
        id: "login",
        name: "login",
        label: "Логин",
        placeholder: "Введите логин",
        error: "Неверный логин",
      },
      {
        id: "password",
        name: "password",
        placeholder: "Введите пароль",
        label: "Пароль",
      },
    ],
    actions: [
      {
        text: "Авторизоваться",
        variant: "contained",
        fullWidth: true,
        type: "submit",
      },
      {
        text: "Нет аккаунта?",
        fullWidth: true,
        href: "#sign-up",
      },
    ],
  },
};

export const renderSignIn = () => {
  return compile(pageData);
};
