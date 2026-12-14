import type { AvatarProps } from "../../components/avatar";
import type { TextFieldProps } from "../../components/text-field";
import type { ButtonProps } from "../../components/button";

export const PROFILE_PASSWORD_AVATAR: AvatarProps = {
  editable: true,
  src: "/avatar.jpeg",
  alt: "Аватар",
  size: "large",
};

export const PROFILE_PASSWORD_SETTINGS: TextFieldProps[] = [
  {
    id: "oldPassword",
    name: "oldPassword",
    label: "Старый пароль",
    type: "password",
    inline: true,
  },
  {
    id: "newPassword",
    name: "newPassword",
    label: "Новый пароль",
    type: "password",
    inline: true,
  },
  {
    id: "passwordRepeat",
    name: "password_repeat",
    label: "Повторите новый пароль",
    type: "password",
    inline: true,
  },
];

export const PROFILE_PASSWORD_ACTIONS: ButtonProps[] = [
  {
    text: "Сохранить",
    fullWidth: true,
    variant: "contained",
    type: "submit",
  },
];
