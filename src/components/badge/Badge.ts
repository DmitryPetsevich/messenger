import Component from "../../core/Component";
import template from "./badge.hbs?raw";

import "./badge.scss";
import "./__count/badge__count.scss";

export type BadgeProps = {
  unreadCount: number;
};

export class Badge extends Component<BadgeProps> {
  static componentName = "Badge";

  protected template = template;
}
