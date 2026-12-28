import Component from "@/core/Component";
import type { TextFieldProps } from "@/components/text-field";
import type { ButtonProps } from "@/components/button";
import template from "./form.hbs?raw";

import "./form.scss";
import "./__title/form__title.scss";
import "./__fields/form__fields.scss";
import "./__actions/form__actions.scss";

export type FormProps = {
  title: string;
  fields: TextFieldProps[];
  actions: ButtonProps[];
  onSubmit?: (e: Event) => void;
};

export class Form extends Component<FormProps> {
  static componentName = "Form";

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
