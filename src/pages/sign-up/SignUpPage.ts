import Component from "../../core/Component";
import type { AuthLayoutProps } from "../../layouts/auth-layout";
import template from "./sign-up.hbs?raw";
import { SIGN_UP_ACTIONS, SIGN_UP_FIELDS } from "./config";
import type { FieldName } from "../../utils/validator";
import type { AuthController } from "../../controllers/AuthController";
import type { FormView } from "../../controllers/types";

export class SignUpPage extends Component<AuthLayoutProps> implements FormView {
  static componentName = "SignUpPage";

  protected template = template;
  private controller?: AuthController;

  public setController(controller: AuthController): void {
    this.controller = controller;
  }

  protected props: AuthLayoutProps = {
    formConfig: {
      title: "Регистрация",
      fields: SIGN_UP_FIELDS.map((field) => ({
        ...field,
        onBlur: (e: Event) => this.handleBlur(e),
      })),
      actions: SIGN_UP_ACTIONS,
      onSubmit: (e: Event) => this.handleSubmit(e),
    },
  };

  private handleBlur(e: Event): void {
    const input = e.target as HTMLInputElement;
    this.controller?.handleFieldBlur(input.name as FieldName, input.value);
  }

  private handleSubmit(e: Event): void {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries()) as Partial<
      Record<FieldName, string>
    >;

    this.controller?.handleSignUpSubmit(data);
  }

  public setFieldError(name: FieldName, error: string, value: string): void {
    const updatedFields = this.props.formConfig.fields.map((field) =>
      field.name === name ? { ...field, value, error } : field,
    );

    this.setProps({
      formConfig: {
        ...this.props.formConfig,
        fields: updatedFields,
      },
    });
  }

  public setErrors(
    errors: Partial<Record<FieldName, string>>,
    values: Partial<Record<FieldName, string>>,
  ): void {
    const updatedFields = this.props.formConfig.fields.map((field) => {
      const name = field.name as FieldName;
      return {
        ...field,
        value: values[name] ?? "",
        error: errors[name] ?? "",
      };
    });

    this.setProps({
      formConfig: {
        ...this.props.formConfig,
        fields: updatedFields,
      },
    });
  }
}
