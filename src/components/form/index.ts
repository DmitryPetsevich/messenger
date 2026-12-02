import Handlebars from "handlebars";

import template from "./form.hbs?raw";

import "./form.scss";
import "./__title/form__title.scss";
import "./__fields/form__fields.scss";
import "./__actions/form__actions.scss";

export const registerForm = () => {
  Handlebars.registerPartial("form", template);
};
