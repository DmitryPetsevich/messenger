import Handlebars from "handlebars";
import template from "./home.hbs?raw";

const compile = Handlebars.compile(template);

export const renderHome = () => {
  return compile({});
};
