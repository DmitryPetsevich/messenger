import Component from "../../core/Component";
import type { ErrorLayoutProps } from "../../layouts/error-layout";

import template from "./not-found.hbs?raw";

export class NotFoundPage extends Component<ErrorLayoutProps> {
  static componentName = "NotFoundPage";

  protected template = template;

  protected props: ErrorLayoutProps = {
    code: 404,
    message: "Не туда попали",
    action: {
      href: "/chats",
      text: "Назад к чатам",
    },
  };
}
