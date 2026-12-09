import Handlebars from "handlebars";

import template from "./error-layout.hbs?raw";

import "./error-layout.scss";
import "./__error-code/error-layout__error-code.scss";
import "./__error-message/error-layout__error-message.scss";

export const registerErrorLayout = () => {
  Handlebars.registerPartial("errorLayout", template);
};
