import Component from "../../core/Component";
import type { ProfileLayoutProps } from "../../layouts/profile-layout";
import {
  PROFILE_PASSWORD_ACTIONS,
  PROFILE_PASSWORD_AVATAR,
  PROFILE_PASSWORD_SETTINGS,
} from "./config";
import template from "./profile-password.hbs?raw";
import type { FieldName } from "../../utils/validator";
import type { UserController } from "../../controllers/UserController";
import type { FormView } from "../../controllers/types";

export class ProfilePasswordPage
  extends Component<ProfileLayoutProps>
  implements FormView
{
  static componentName = "ProfilePasswordPage";

  protected template = template;
  private controller?: UserController;

  public setController(controller: UserController): void {
    this.controller = controller;
  }

  protected props: ProfileLayoutProps = {
    avatar: PROFILE_PASSWORD_AVATAR,
    settings: PROFILE_PASSWORD_SETTINGS.map((field) => ({
      ...field,
      onBlur: (e: Event) => this.handleBlur(e),
    })),
    actions: PROFILE_PASSWORD_ACTIONS,
    onSubmit: (e: Event) => this.handleSubmit(e),
  };

  private handleBlur(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.controller?.handleFieldBlur(input.name as FieldName, input.value);
  }

  private handleSubmit(e: Event): void {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form).entries()) as Partial<
      Record<FieldName, string>
    >;

    this.controller?.handlePasswordSubmit(data);
  }

  public setFieldError(name: FieldName, error: string, value: string): void {
    const updatedSettings = this.props.settings?.map((field) =>
      field.name === name ? { ...field, value, error } : field,
    );

    this.setProps({
      settings: updatedSettings,
    });
  }

  public setErrors(
    errors: Partial<Record<FieldName, string>>,
    values: Partial<Record<FieldName, string>>,
  ): void {
    const updatedSettings = this.props.settings?.map((field) => {
      const name = field.name as FieldName;
      return {
        ...field,
        value: values[name] ?? "",
        error: errors[name] ?? "",
      };
    });

    this.setProps({
      settings: updatedSettings,
    });
  }
}
