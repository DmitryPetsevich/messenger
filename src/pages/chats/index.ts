import Handlebars from "handlebars";

import template from "./chats.hbs?raw";

import "./chats.scss";
import "./__chat/chats__chat.scss";
import "./__chat-header/chats__chat-header.scss";
import "./__chat-name/chats__chat-name.scss";
import "./__chat-input-area/chats__chat-input-area.scss";
import "./__chat-messages/chats__chat-messages.scss";
import "./__search/chats__search.scss";
import "./__sidebar/chats__sidebar.scss";
import "./__sidebar-header/chats__sidebar-header.scss";

const compile = Handlebars.compile(template);

const pageData = {
  chat: {
    name: "Дмитрий",
    avatar: "/avatar.jpeg",
  },
  chats: [
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 5,
    },
    {
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 120,
    },
    {
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
      active: true,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
    {
      avatar: "/avatar.jpeg",
      name: "Дмитрий",
      datetime: "10:58",
      message: "Это какое-то длинное тестовое сообщение",
      unreadCount: 0,
    },
  ],
};

export const renderChats = () => {
  return compile(pageData);
};
