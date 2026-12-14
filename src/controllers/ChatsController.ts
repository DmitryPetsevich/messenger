import type { ChatsModel } from "../models/ChatsModel";
import type { ChatsView } from "./types";

export class ChatsController {
  private model: ChatsModel;
  private view: ChatsView;

  constructor(view: ChatsView, model: ChatsModel) {
    this.view = view;
    this.model = model;
  }

  public init(): void {
    this.view.updateChats(this.model.getChats(), this.model.getActiveChat());
  }

  public handleMessageBlur(value: string): void {
    const error = this.model.validateMessage(value);
    this.view.setMessageError(error);
  }

  public handleSendMessage(message: string): void {
    const error = this.model.validateMessage(message);

    this.view.setMessageError(error);

    if (error) {
      return;
    }

    const data = message.trim();

    this.model.sendMessage(data);

    this.view.updateChats(this.model.getChats(), this.model.getActiveChat());
  }
}
