import Handlebars from "handlebars";

import template from "./profile-layout.hbs?raw";

import "./profile-layout.scss";
import "./__title/profile-layout__title.scss";
import "./__avatar/profile-layout__avatar.scss";
import "./__settings/profile-layout__settings.scss";
import "./__fields/profile-layout__fields.scss";
import "./__actions/profile-layout__actions.scss";

export const registerProfileLayout = () => {
  Handlebars.registerPartial("profileLayout", template);
};
