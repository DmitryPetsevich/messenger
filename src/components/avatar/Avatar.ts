import Component from "../../core/Component";
import template from "./avatar.hbs?raw";

import "./avatar.scss";
import "./__image/avatar__image.scss";
import "./__input/avatar__input.scss";
import "./__overlay/avatar__overlay.scss";
import "./__placeholder/avatar__placeholder.scss";
import "./_editable/avatar_editable.scss";
import "./_size-small/avatar_size-small.scss";
import "./_size-large/avatar_size-large.scss";

export type AvatarProps = {
  src?: string;
  alt?: string;
  editable?: boolean;
  size?: "small" | "large";
  onChange?: (e: Event) => void;
};

export class Avatar extends Component<AvatarProps> {
  static componentName = "Avatar";

  protected template = template;

  protected events = {
    change: (e: Event) => {
      if (this.props.onChange) {
        this.props.onChange(e);
      }
    },
  };
}
