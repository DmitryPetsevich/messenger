import Handlebars from "handlebars";

import template from "./setting-field.hbs?raw";

import "./setting-field.scss";
import "./__label/setting-field__label.scss";
import "./__input/setting-field__input.scss";
import "./_disabled/setting-field_disabled.scss";

export const registerSettingField = () => {
  Handlebars.registerPartial("settingField", template);
};
