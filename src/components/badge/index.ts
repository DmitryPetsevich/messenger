import Handlebars from "handlebars";

import template from "./badge.hbs?raw";

import "./badge.scss";
import "./__count/badge__count.scss";

export const registerBadge = () => {
  Handlebars.registerPartial("badge", template);
};
