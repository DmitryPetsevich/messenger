import type { ChatWithMessages } from "../pages/chats/config";
import type { FieldName } from "../utils/validator";

export interface FormView {
  setFieldError(name: FieldName, error: string, value: string): void;
  setErrors(
    errors: Partial<Record<FieldName, string>>,
    values: Partial<Record<FieldName, string>>,
  ): void;
}

export interface ChatsView {
  updateChats(chats: ChatWithMessages[], activeChat?: ChatWithMessages): void;
  setMessageError(error: string): void;
}
