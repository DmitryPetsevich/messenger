import Handlebars from "handlebars";

import template from "./auth-layout.hbs?raw";

import "./auth-layout.scss";

export const registerAuthLayout = () => {
  Handlebars.registerPartial("authLayout", template);
};
