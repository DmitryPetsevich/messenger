import Handlebars from "handlebars";

import { formatBadgeCount } from "./formatBadgeCount";

const registerHelpers = () => {
  Handlebars.registerHelper("formatBadgeCount", formatBadgeCount);
};

export default registerHelpers;
