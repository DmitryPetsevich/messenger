import Component from "../../core/Component";
import type { AvatarProps } from "../../components/avatar";
import type { TextFieldProps } from "../../components/text-field";
import type { ButtonProps } from "../../components/button";
import template from "./profile-layout.hbs?raw";

import "./profile-layout.scss";
import "./__title/profile-layout__title.scss";
import "./__avatar/profile-layout__avatar.scss";
import "./__settings/profile-layout__settings.scss";
import "./__fields/profile-layout__fields.scss";
import "./__actions/profile-layout__actions.scss";

export type ProfileLayoutProps = {
  avatar?: AvatarProps;
  title?: string;
  settings: TextFieldProps[];
  actions: ButtonProps[];
  onSubmit?: (e: Event) => void;
};

export class ProfileLayout extends Component<ProfileLayoutProps> {
  static componentName = "ProfileLayout";

  protected template = template;

  protected events = {
    submit: (e: Event) => {
      e.preventDefault();
      if (this.props.onSubmit) {
        this.props.onSubmit(e);
      }
    },
  };
}
