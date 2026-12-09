import Handlebars from "handlebars";

import template from "./sign-up.hbs?raw";

const compile = Handlebars.compile(template);

const pageData = {
  formConfig: {
    title: "Регистрация",
    fields: [
      {
        id: "email",
        name: "email",
        label: "Почта",
        placeholder: "Введите адрес электронной почты",
        type: "email",
      },
      {
        id: "login",
        name: "login",
        label: "Логин",
        placeholder: "Введите логин",
      },
      {
        id: "firstName",
        name: "first_name",
        label: "Имя",
        placeholder: "Введите имя",
      },
      {
        id: "secondName",
        name: "second_name",
        label: "Фамилия",
        placeholder: "Введите фамилию",
      },
      {
        id: "phone",
        name: "phone",
        label: "Телефон",
        placeholder: "Введите номер телефона",
      },
      {
        id: "password",
        name: "password",
        placeholder: "Введите пароль",
        type: "password",
        label: "Пароль",
      },
      {
        id: "passwordRepeat",
        name: "password_repeat",
        placeholder: "Введите пароль",
        label: "Пароль (еще раз)",
        type: "password",
        error: "Пароли не совпадают",
      },
    ],
    actions: [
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
    ],
  },
};

export const renderSignUp = () => {
  return compile(pageData);
};
