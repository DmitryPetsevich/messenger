import Component from "../../core/Component";
import type { ProfileLayoutProps } from "../../layouts/profile-layout";
import {
  PROFILE_SETTINGS_ACTIONS,
  PROFILE_SETTINGS_AVATAR,
  PROFILE_SETTINGS_FIELDS,
} from "./config";
import template from "./profile-settings.hbs?raw";

export class ProfileSettingsPage extends Component<ProfileLayoutProps> {
  static componentName = "ProfileSettingsPage";

  protected template = template;

  protected props: ProfileLayoutProps = {
    avatar: {
      ...PROFILE_SETTINGS_AVATAR,
      onChange: (e: Event) => this.handleAvatarChange(e),
    },
    settings: PROFILE_SETTINGS_FIELDS.map((field) => ({
      ...field,
      onBlur: (e: Event) => this.handleBlur(e),
      onFocus: (e: Event) => this.handleFocus(e),
    })),
    actions: PROFILE_SETTINGS_ACTIONS,
    onSubmit: (e: Event) => this.handleSubmit(e),
  };

  private handleAvatarChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      console.log("Новый аватар:", file);
    }
  }

  private handleBlur(e: Event): void {
    const input = e.target as HTMLInputElement;
    console.log(`Blur [${input.name}]:`, input.value);
  }

  private handleFocus(e: Event): void {
    const input = e.target as HTMLInputElement;
    console.log(`Focus [${input.name}]`);
  }

  private handleSubmit(e: Event): void {
    const form = e.target as HTMLFormElement;
    const data = Object.fromEntries(new FormData(form).entries());

    console.log("ProfileSettings submit:", data);
  }
}
