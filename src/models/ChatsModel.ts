import { INITIAL_CHATS, type ChatWithMessages } from "../pages/chats/config";
import { Validator } from "../utils/validator";

export class ChatsModel {
  private chats: ChatWithMessages[] = [...INITIAL_CHATS];

  public getChats(): ChatWithMessages[] {
    return this.chats;
  }

  public getActiveChat(): ChatWithMessages | undefined {
    return this.chats.find((chat) => chat.active);
  }

  public validateMessage(value: string): string {
    return Validator.validateField("message", value);
  }

  public sendMessage(text: string): void {
    const activeChat = this.getActiveChat();

    if (!activeChat) {
      return;
    }

    activeChat.messages.push({
      text,
      time: "12:00",
      isOwn: true,
    });
    activeChat.message = text;
  }
}
