import Handlebars from "handlebars";

import { formatBadgeCount } from "./formatBadgeCount";

export const registerHelpers = () => {
  Handlebars.registerHelper("formatBadgeCount", formatBadgeCount);
};
