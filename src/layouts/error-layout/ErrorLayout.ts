import Component from "../../core/Component";
import template from "./error-layout.hbs?raw";

import "./error-layout.scss";
import "./__error-code/error-layout__error-code.scss";
import "./__error-message/error-layout__error-message.scss";

export type ErrorLayoutProps = {
  code: number | string;
  message: string;
  action: {
    href: string;
    text: string;
  };
};

export class ErrorLayout extends Component<ErrorLayoutProps> {
  static componentName = "ErrorLayout";

  protected template = template;
}
