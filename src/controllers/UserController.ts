import type { UserModel } from "@/models/UserModel";
import type { FormView } from "@/controllers/types";
import type { FieldName } from "@/utils/validator";

export class UserController {
  private model: UserModel;
  private view: FormView;

  constructor(view: FormView, model: UserModel) {
    this.view = view;
    this.model = model;
  }

  public handleFieldBlur(name: FieldName, value: string): void {
    const error = this.model.validateField(name, value);
    this.view.setFieldError(name, error, value);
  }

  public handleProfileSubmit(data: Partial<Record<FieldName, string>>): void {
    const errors = this.model.validateForm(data);
    this.view.setErrors(errors, data);

    const isValid = Object.values(errors).every((error) => error === "");
    if (!isValid) {
      return;
    }

    this.model.updateProfile(data);
  }

  public handlePasswordSubmit(data: Partial<Record<FieldName, string>>): void {
    const errors = this.model.validateForm(data);

    if (data.password !== data.password_repeat) {
      errors.password_repeat = "Пароли не совпадают";
    }

    this.view.setErrors(errors, data);

    const isValid = Object.values(errors).every((error) => error === "");
    if (!isValid) {
      return;
    }

    this.model.updatePassword(data);
  }

  public handleAvatarChange(file: File): void {
    this.model.updateAvatar(file);
  }
}
