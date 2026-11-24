import Handlebars from "handlebars";

import template from "./profile-password.hbs?raw";

const pageData = {
  avatar: {
    editable: true,
    src: "/avatar.jpeg",
    alt: "Аватар",
    size: "large",
  },
  settings: [
    {
      id: "oldPassword",
      name: "oldPassword",
      label: "Старый пароль",
      type: "password",
      value: "123456",
    },
    {
      id: "newPassword",
      name: "newPassword",
      label: "Новый пароль",
      type: "password",
    },
    {
      id: "confirmPassword",
      name: "confirmPassword",
      label: "Повторите новый пароль",
      type: "password",
    },
  ],
  actions: [
    {
      text: "Сохранить",
      fullWidth: true,
      variant: "contained",
      type: "submit",
    },
  ],
};

const compile = Handlebars.compile(template);

export const renderProfilePassword = () => {
  return compile(pageData);
};
