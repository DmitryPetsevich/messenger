import Component from "../../core/Component";
import template from "./message.hbs?raw";

import "./message.scss";
import "./__meta/message__meta.scss";
import "./__status/message__status.scss";
import "./__text/message__text.scss";
import "./__time/message__time.scss";
import "./_own/message_own.scss";

export type MessageProps = {
  text: string;
  time: string;
  isOwn?: boolean;
  // Добавил свойство для обработки статуса "Прочитано/Не прочитано", но пока не отобразил
  // в шаблоне и в стилях, т.к. не подобрал и не настроил соответствующие иконки
  isRead?: boolean;
};

export class Message extends Component<MessageProps> {
  static componentName = "Message";

  protected template = template;
}
