import type { AuthModel } from "../models/AuthModel";
import type { FormView } from "./types";
import type { FieldName } from "../utils/validator";

export class AuthController {
  private model: AuthModel;
  private view: FormView;

  constructor(view: FormView, model: AuthModel) {
    this.view = view;
    this.model = model;
  }

  public handleFieldBlur(name: FieldName, value: string): void {
    const error = this.model.validateField(name, value);
    this.view.setFieldError(name, error, value);
  }

  public handleSignInSubmit(data: Partial<Record<FieldName, string>>): void {
    const errors = this.model.validateForm(data);
    this.view.setErrors(errors, data);

    const isValid = Object.values(errors).every((error) => error === "");
    if (!isValid) {
      return;
    }

    this.model.signIn(data);
  }

  public handleSignUpSubmit(data: Partial<Record<FieldName, string>>): void {
    const errors = this.model.validateForm(data);

    if (data.password !== data.password_repeat) {
      errors.password_repeat = "Пароли не совпадают";
    }

    this.view.setErrors(errors, data);

    const isValid = Object.values(errors).every((error) => error === "");
    if (!isValid) {
      return;
    }

    this.model.signUp(data);
  }
}
