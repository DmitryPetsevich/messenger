import Handlebars from "handlebars";

import template from "./profile.hbs?raw";

const pageData = {
  title: "Дмитрий",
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
      disabled: true,
      value: "pochta@yandex.ru",
      type: "email",
    },
    {
      id: "login",
      name: "login",
      label: "Логин",
      disabled: true,
      value: "dmitrypetsevich",
    },
    {
      id: "firstName",
      name: "first_name",
      label: "Имя",
      disabled: true,
      value: "Дмитрий",
    },
    {
      id: "secondName",
      name: "second_name",
      label: "Фамилия",
      disabled: true,
      value: "Пецевич",
    },
    {
      id: "displayName",
      name: "display_name",
      label: "Имя в чате",
      disabled: true,
      value: "Дмитрий П.",
    },
    {
      id: "phone",
      name: "phone",
      label: "Телефон",
      disabled: true,
      value: "+375 29 111 11 11",
    },
  ],
  actions: [
    {
      text: "Изменить данные",
      fullWidth: true,
      href: "/profile-settings",
    },
    {
      text: "Изменить пароль",
      fullWidth: true,
      href: "/profile-password",
    },
  ],
};

const compile = Handlebars.compile(template);

export const renderProfile = () => {
  return compile(pageData);
};
