import type { AvatarProps } from "../../components/avatar";
import type { TextFieldProps } from "../../components/text-field";
import type { ButtonProps } from "../../components/button";

export const PROFILE_SETTINGS_AVATAR: AvatarProps = {
  editable: true,
  src: "/avatar.jpeg",
  alt: "Аватар",
  size: "large",
};

export const PROFILE_SETTINGS_FIELDS: TextFieldProps[] = [
  {
    id: "email",
    name: "email",
    label: "Почта",
    value: "pochta@yandex.ru",
    type: "email",
    inline: true,
  },
  {
    id: "login",
    name: "login",
    label: "Логин",
    value: "dmitrypetsevich",
    inline: true,
  },
  {
    id: "firstName",
    name: "first_name",
    label: "Имя",
    value: "Дмитрий",
    inline: true,
  },
  {
    id: "secondName",
    name: "second_name",
    label: "Фамилия",
    value: "Пецевич",
    inline: true,
  },
  {
    id: "displayName",
    name: "display_name",
    label: "Имя в чате",
    value: "Дмитрий П.",
    inline: true,
  },
  {
    id: "phone",
    name: "phone",
    label: "Телефон",
    type: "tel",
    value: "+375 29 111 11 11",
    inline: true,
  },
];

export const PROFILE_SETTINGS_ACTIONS: ButtonProps[] = [
  {
    text: "Сохранить",
    fullWidth: true,
    variant: "contained",
    type: "submit",
  },
];
