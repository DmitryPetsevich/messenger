import Component from "../../core/Component";
import type { AuthLayoutProps } from "../../layouts/auth-layout";
import template from "./sign-in.hbs?raw";
import { SIGN_IN_ACTIONS, SIGN_IN_FIELDS } from "./config";

export class SignInPage extends Component<AuthLayoutProps> {
  static componentName = "SignInPage";

  protected template = template;

  protected props: AuthLayoutProps = {
    formConfig: {
      title: "Вход",
      fields: SIGN_IN_FIELDS.map((field) => ({
        ...field,
        onBlur: (e: Event) => this.handleBlur(e),
        onFocus: (e: Event) => this.handleFocus(e),
      })),
      actions: SIGN_IN_ACTIONS,
      onSubmit: (e: Event) => this.handleSubmit(e),
    },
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
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    console.log("SignIn submit:", data);
  }
}
