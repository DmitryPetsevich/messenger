import Component from "../../core/Component";
import type { ProfileLayoutProps } from "../../layouts/profile-layout";
import {
  PROFILE_PASSWORD_ACTIONS,
  PROFILE_PASSWORD_AVATAR,
  PROFILE_PASSWORD_SETTINGS,
} from "./config";
import template from "./profile-password.hbs?raw";

export class ProfilePasswordPage extends Component<ProfileLayoutProps> {
  static componentName = "ProfilePasswordPage";

  protected template = template;

  protected props: ProfileLayoutProps = {
    avatar: PROFILE_PASSWORD_AVATAR,
    settings: PROFILE_PASSWORD_SETTINGS.map((field) => ({
      ...field,
      onBlur: (e: Event) => this.handleBlur(e),
      onFocus: (e: Event) => this.handleFocus(e),
    })),
    actions: PROFILE_PASSWORD_ACTIONS,
    onSubmit: (e: Event) => this.handleSubmit(e),
  };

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

    console.log("ProfilePassword submit:", data);
  }
}
