import Component from "@/core/Component";
import type { InputProps } from "@/components/input";
import template from "./text-field.hbs?raw";

import "./text-field.scss";
import "./__control/text-field__control.scss";
import "./__label/text-field__label.scss";
import "./__error/text-field__error.scss";
import "./_inline/text-field_inline.scss";
import "./_full-width/text-field_full-width.scss";

export type TextFieldProps = InputProps & {
  label?: string;
  fullWidth?: boolean;
  error?: string;
  inline?: boolean;
};

export class TextField extends Component<TextFieldProps> {
  static componentName = "TextField";

  protected template = template;
}
