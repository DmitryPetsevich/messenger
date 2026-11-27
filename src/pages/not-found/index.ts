import Handlebars from "handlebars";

import template from "./not-found.hbs?raw";

const compile = Handlebars.compile(template);

const pageData = {
  code: 404,
  message: "Не туда попали",
  action: {
    href: "/#chats",
    text: "Назад к чатам",
  },
};

export const render404Page = () => {
  return compile(pageData);
};
