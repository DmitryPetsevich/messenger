import Component from "../../core/Component";
import template from "./chat-list.hbs?raw";

import "./chat-list.scss";
import "./__item/chat-list__item.scss";
import "./__item-avatar/chat-list__item-avatar.scss";
import "./__item-body/chat-list__item-body.scss";
import "./__item-datetime/chat-list__item-datetime.scss";
import "./__item-header/chat-list__item-header.scss";
import "./__item-info/chat-list__item-info.scss";
import "./__item-last-message/chat-list__item-last-message.scss";
import "./__item-name/chat-list__item-name.scss";
import "./__item-unread-count/chat-list__item-unread-count.scss";
import "./_item-active/chat-list_item-active.scss";

type ChatItem = {
  id: number | string;
  avatar?: string;
  name: string;
  datetime: string;
  message: string;
  unreadCount?: number;
  active?: boolean;
};

type ChatListProps = {
  chats: ChatItem[];
  onSelectChat?: (chatId: string) => void;
};

class ChatList extends Component<ChatListProps> {
  static componentName = "ChatList";

  protected template = template;

  protected events = {
    click: (e: Event) => {
      const target = e.target as HTMLElement;
      const item = target.closest<HTMLElement>("[data-chat-id]");
      const chatId = item?.dataset.chatId;

      if (chatId && this.props.onSelectChat) {
        this.props.onSelectChat(chatId);
      }
    },
  };
}

export { ChatList, type ChatItem, type ChatListProps };
