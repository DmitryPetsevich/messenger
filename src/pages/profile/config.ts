import type { AvatarProps } from "../../components/avatar";
import type { TextFieldProps } from "../../components/text-field";
import type { ButtonProps } from "../../components/button";

export const PROFILE_AVATAR: AvatarProps = {
  editable: true,
  src: "/avatar.jpeg",
  alt: "Аватар",
  size: "large",
};

export const PROFILE_SETTINGS: TextFieldProps[] = [
  {
    id: "email",
    name: "email",
    label: "Почта",
    disabled: true,
    value: "pochta@yandex.ru",
    type: "email",
    inline: true,
  },
  {
    id: "login",
    name: "login",
    label: "Логин",
    disabled: true,
    value: "dmitrypetsevich",
    inline: true,
  },
  {
    id: "firstName",
    name: "first_name",
    label: "Имя",
    disabled: true,
    value: "Дмитрий",
    inline: true,
  },
  {
    id: "secondName",
    name: "second_name",
    label: "Фамилия",
    disabled: true,
    value: "Пецевич",
    inline: true,
  },
  {
    id: "displayName",
    name: "display_name",
    label: "Имя в чате",
    disabled: true,
    value: "Дмитрий П.",
    inline: true,
  },
  {
    id: "phone",
    name: "phone",
    label: "Телефон",
    disabled: true,
    type: "tel",
    value: "+375 29 111 11 11",
    inline: true,
  },
];

export const PROFILE_ACTIONS: ButtonProps[] = [
  {
    text: "Изменить данные",
    fullWidth: true,
    href: "/profile-settings",
  },
  {
    text: "Изменить пароль",
    fullWidth: true,
    href: "/profile-password",
  },
];
