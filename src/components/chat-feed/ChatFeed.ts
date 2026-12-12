import Component from "../../core/Component";
import type { MessageProps } from "../message";
import template from "./chat-feed.hbs?raw";

import "./chat-feed.scss";
import "./__empty/chat-feed__empty.scss";
import "./__header/chat-feed__header.scss";
import "./__input-area/chat-feed__input-area.scss";
import "./__messages/chat-feed__messages.scss";
import "./__name/chat-feed__name.scss";

export type ChatFeedProps = {
  avatar?: string;
  name?: string;
  messages: MessageProps[];
  onBlur?: (e: Event) => void;
  onFocus?: (e: Event) => void;
  onSendMessage?: (message: string) => void;
};

export class ChatFeed extends Component<ChatFeedProps> {
  static componentName = "ChatFeed";

  protected template = template;

  protected events = {
    submit: (e: Event) => {
      e.preventDefault();
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      const message = String(formData.get("message") || "").trim();

      console.log("Message submit:", { message });

      if (message && this.props.onSendMessage) {
        this.props.onSendMessage(message);
      }

      form.reset();
    },
  };
}
