import Component from "../../core/Component";
import { INITIAL_CHATS, type ChatWithMessages } from "./config";
import template from "./chats.hbs?raw";

import "./chats.scss";
import "./__search/chats__search.scss";
import "./__sidebar/chats__sidebar.scss";
import "./__sidebar-header/chats__sidebar-header.scss";

type ChatsPageProps = {
  chats: ChatWithMessages[];
  activeChat?: ChatWithMessages;
  onBlur?: (e: Event) => void;
  onFocus?: (e: Event) => void;
};

export class ChatsPage extends Component<ChatsPageProps> {
  static componentName = "ChatsPage";

  protected template = template;

  protected props: ChatsPageProps = {
    chats: INITIAL_CHATS,
    activeChat: INITIAL_CHATS.find((chat) => chat.active),
    onBlur: (e: Event) => this.handleBlur(e),
    onFocus: (e: Event) => this.handleFocus(e),
  };

  private handleBlur(e: Event): void {
    const input = e.target as HTMLInputElement;
    console.log("Blur [message]:", input.value);
  }

  private handleFocus(e: Event): void {
    const input = e.target as HTMLInputElement;
    console.log("Focus [message]:", input.value);
  }
}
