import Component from "../../core/Component";
import template from "./button.hbs?raw";

import "./button.scss";
import "./__text/button__text.scss";
import "./_full-width/button_full-width.scss";
import "./_variant_outlined/button_variant_outlined.scss";
import "./_variant_contained/button_variant_contained.scss";

export type ButtonProps = {
  text: string;
  href?: string;
  fullWidth?: boolean;
  variant?: "contained" | "outlined";
  type?: "button" | "submit" | "reset";
  onClick?: (e: Event) => void;
};

export class Button extends Component<ButtonProps> {
  static componentName = "Button";

  protected template = template;

  protected events = {
    click: (e: Event) => {
      if (this.props.onClick) {
        this.props.onClick(e);
      }
    },
  };
}
