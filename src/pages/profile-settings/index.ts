import Handlebars from "handlebars";

import template from "./profile-settings.hbs?raw";

const compile = Handlebars.compile(template);

const pageData = {
  avatar: {
    editable: true,
    src: "/avatar.jpeg",
    alt: "Аватар",
    size: "large",
  },
  settings: [
    {
      id: "email",
      name: "email",
      label: "Почта",
      value: "pochta@yandex.ru",
      type: "email",
    },
    {
      id: "login",
      name: "login",
      label: "Логин",
      value: "dmitrypetsevich",
    },
    {
      id: "firstName",
      name: "first_name",
      label: "Имя",
      value: "Дмитрий",
    },
    {
      id: "secondName",
      name: "second_name",
      label: "Фамилия",
      value: "Пецевич",
    },
    {
      id: "displayName",
      name: "display_name",
      label: "Имя в чате",
      value: "Дмитрий П.",
    },
    {
      id: "phone",
      name: "phone",
      label: "Телефон",
      value: "+375 29 111 11 11",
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

export const renderProfileSettings = () => {
  return compile(pageData);
};
