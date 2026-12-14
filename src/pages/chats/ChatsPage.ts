import Component from "../../core/Component";
import { INITIAL_CHATS, type ChatWithMessages } from "./config";
import template from "./chats.hbs?raw";
import type { ChatsController } from "../../controllers/ChatsController";
import type { ChatsView } from "../../controllers/types";

import "./chats.scss";
import "./__search/chats__search.scss";
import "./__sidebar/chats__sidebar.scss";
import "./__sidebar-header/chats__sidebar-header.scss";

type ChatsPageProps = {
  chats: ChatWithMessages[];
  activeChat?: ChatWithMessages;
  messageError?: string;
  onBlur?: (e: Event) => void;
  onSendMessage?: (message: string) => void;
};

export class ChatsPage extends Component<ChatsPageProps> implements ChatsView {
  static componentName = "ChatsPage";

  protected template = template;
  private controller?: ChatsController;

  public setController(controller: ChatsController): void {
    this.controller = controller;
  }

  protected props: ChatsPageProps = {
    chats: INITIAL_CHATS,
    activeChat: INITIAL_CHATS.find((chat) => chat.active),
    messageError: "",
    onBlur: (e: Event) => this.handleBlur(e),
    onSendMessage: (message: string) =>
      this.controller?.handleSendMessage(message),
  };

  private handleBlur(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.controller?.handleMessageBlur(input.value);
  }

  public updateChats(
    chats: ChatWithMessages[],
    activeChat?: ChatWithMessages,
  ): void {
    this.setProps({
      chats,
      activeChat,
      messageError: "",
    });
  }

  public setMessageError(error: string): void {
    this.setProps({
      messageError: error,
    });
  }
}
