import Component from "../../core/Component";
import type { ProfileLayoutProps } from "../../layouts/profile-layout";
import {
  PROFILE_SETTINGS_ACTIONS,
  PROFILE_SETTINGS_AVATAR,
  PROFILE_SETTINGS_FIELDS,
} from "./config";
import template from "./profile-settings.hbs?raw";
import type { FieldName } from "../../utils/validator";
import type { UserController } from "../../controllers/UserController";
import type { FormView } from "../../controllers/types";

export class ProfileSettingsPage
  extends Component<ProfileLayoutProps>
  implements FormView
{
  static componentName = "ProfileSettingsPage";

  protected template = template;
  private controller?: UserController;

  public setController(controller: UserController): void {
    this.controller = controller;
  }

  protected props: ProfileLayoutProps = {
    avatar: {
      ...PROFILE_SETTINGS_AVATAR,
      onChange: (e: Event) => this.handleAvatarChange(e),
    },
    settings: PROFILE_SETTINGS_FIELDS.map((field) => ({
      ...field,
      onBlur: (e: Event) => this.handleBlur(e),
    })),
    actions: PROFILE_SETTINGS_ACTIONS,
    onSubmit: (e: Event) => this.handleSubmit(e),
  };

  private handleAvatarChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.controller?.handleAvatarChange(file);
    }
  }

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

    this.controller?.handleProfileSubmit(data);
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
