import type { ChatItem } from "../../components/chat-list";
import type { MessageProps } from "../../components/message";

export type ChatWithMessages = ChatItem & {
  messages: MessageProps[];
};

export const INITIAL_CHATS: ChatWithMessages[] = [
  {
    id: 1,
    avatar: "/avatar.jpeg",
    name: "Дмитрий",
    datetime: "10:58",
    message: "Это какое-то длинное тестовое сообщение",
    unreadCount: 5,
    messages: [],
  },
  {
    id: 2,
    name: "Дмитрий",
    datetime: "10:58",
    message: "Это какое-то длинное тестовое сообщение",
    unreadCount: 120,
    messages: [],
  },
  {
    id: 3,
    name: "Дмитрий",
    datetime: "10:58",
    message: "Это какое-то длинное тестовое сообщение",
    unreadCount: 0,
    messages: [],
  },
  {
    id: 4,
    avatar: "/avatar.jpeg",
    name: "Дмитрий",
    datetime: "10:58",
    message: "Это какое-то длинное тестовое сообщение",
    unreadCount: 0,
    active: true,
    messages: [
      { text: "Это входящее сообщение.", time: "10:56", isOwn: false },
      {
        text: "Это исходящее сообщение!",
        time: "10:58",
        isOwn: true,
        isRead: true,
      },
    ],
  },
];
