import Component from "../../core/Component";
import type { ProfileLayoutProps } from "../../layouts/profile-layout";
import template from "./profile.hbs?raw";
import { PROFILE_ACTIONS, PROFILE_AVATAR, PROFILE_SETTINGS } from "./config";

export class ProfilePage extends Component<ProfileLayoutProps> {
  static componentName = "ProfilePage";

  protected template = template;

  protected props: ProfileLayoutProps = {
    title: "Дмитрий",
    avatar: {
      ...PROFILE_AVATAR,
      onChange: (e: Event) => this.handleAvatarChange(e),
    },
    settings: PROFILE_SETTINGS,
    actions: PROFILE_ACTIONS,
  };

  private handleAvatarChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      console.log("Выбран новый аватар:", file);
    }
  }
}
