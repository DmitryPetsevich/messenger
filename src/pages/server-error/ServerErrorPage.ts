import Component from "../../core/Component";
import type { ErrorLayoutProps } from "../../layouts/error-layout";
import template from "./server-error.hbs?raw";

export class ServerErrorPage extends Component<ErrorLayoutProps> {
  static componentName = "ServerErrorPage";

  protected template = template;

  protected props: ErrorLayoutProps = {
    code: 500,
    message: "Мы уже фиксим",
    action: {
      href: "/chats",
      text: "Назад к чатам",
    },
  };
}
