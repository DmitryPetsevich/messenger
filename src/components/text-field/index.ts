import Handlebars from "handlebars";

import template from "./text-field.hbs?raw";

import "./text-field.scss";
import "./__error/text-field__error.scss";
import "./__input/text-field__input.scss";
import "./__label/text-field__label.scss";
import "./_full-width/text-field_full-width.scss";
import "./_variant_filled/text-field_variant_filled.scss";
import "./_round/text-filed_round.scss";

export const registerTextfield = () => {
  Handlebars.registerPartial("textField", template);
};
