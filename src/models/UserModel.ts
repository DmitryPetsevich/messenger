import { Validator, type FieldName } from "../utils/validator";

export class UserModel {
  public validateField(name: FieldName, value: string): string {
    return Validator.validateField(name, value);
  }

  public validateForm(
    data: Partial<Record<FieldName, string>>,
  ): Partial<Record<FieldName, string>> {
    return Validator.validateForm(data);
  }

  public updateProfile(data: Partial<Record<FieldName, string>>): void {
    console.log("Обновление данных профиля:", data);
  }

  public updatePassword(data: Partial<Record<FieldName, string>>): void {
    console.log("Смена пароля:", data);
  }

  public updateAvatar(file: File): void {
    console.log("Смена аватара:", file.name);
  }
}
