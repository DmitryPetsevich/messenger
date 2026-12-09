import Handlebars from "handlebars";

import template from "./button.hbs?raw";

import "./button.scss";
import "./__text/button__text.scss";
import "./_full-width/button_full-width.scss";
import "./_variant_outlined/button_variant_outlined.scss";
import "./_variant_contained/button_variant_contained.scss";

export const registerButton = () => {
  Handlebars.registerPartial("button", template);
};
