import Component from "../../core/Component";
import template from "./input.hbs?raw";

import "./input.scss";
import "./_variant_filled/input_variant_filled.scss";
import "./_variant_underlined/input_variant_underlined.scss";
import "./_round/input_round.scss";

export type InputProps = {
  id?: string;
  name?: string;
  type?: "text" | "password" | "email" | "tel" | "search" | "number";
  placeholder?: string;
  value?: string;
  className?: string;
  variant?: "filled" | "underlined";
  round?: boolean;
  disabled?: boolean;
  onBlur?: (e: Event) => void;
  onFocus?: (e: Event) => void;
};

export class Input extends Component<InputProps> {
  static componentName = "Input";

  protected template = template;

  protected events = {
    blur: (e: Event) => {
      if (this.props.onBlur) {
        this.props.onBlur(e);
      }
    },
    focus: (e: Event) => {
      if (this.props.onFocus) {
        this.props.onFocus(e);
      }
    },
  };
}
