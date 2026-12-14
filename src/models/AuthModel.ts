import { Validator, type FieldName } from "../utils/validator";

export class AuthModel {
  public validateField(name: FieldName, value: string): string {
    return Validator.validateField(name, value);
  }

  public validateForm(
    data: Partial<Record<FieldName, string>>,
  ): Partial<Record<FieldName, string>> {
    return Validator.validateForm(data);
  }

  public signIn(data: Partial<Record<FieldName, string>>): void {
    console.log("Вход:", data);
  }

  public signUp(data: Partial<Record<FieldName, string>>): void {
    console.log("Регистрация:", data);
  }
}
