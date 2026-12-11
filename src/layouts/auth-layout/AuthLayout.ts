import Component from "../../core/Component";
import type { FormProps } from "../../components/form";
import template from "./auth-layout.hbs?raw";

import "./auth-layout.scss";

export type AuthLayoutProps = {
  formConfig: FormProps;
};

export class AuthLayout extends Component<AuthLayoutProps> {
  static componentName = "AuthLayout";

  protected template = template;
}
