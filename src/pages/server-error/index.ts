import Handlebars from "handlebars";

import template from "./server-error.hbs?raw";

const compile = Handlebars.compile(template);

const pageData = {
  code: 500,
  message: "Мы уже фиксим",
  action: {
    href: "/#chats",
    text: "Назад к чатам",
  },
};

export const renderServerErrorPage = () => {
  return compile(pageData);
};
