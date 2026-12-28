import Handlebars from "handlebars";
import type Component from "./Component";

type ChildMeta = {
  component: Component;
  embed(node: DocumentFragment): void;
};

class TemplateBuilder {
  public build(template: string, props: Record<string, unknown>) {
    const context = {
      ...props,
      __children: [] as ChildMeta[],
      __refs: {} as Record<string, Element>,
    };

    const html = Handlebars.compile(template)(context);
    const templateElement = document.createElement("template");

    templateElement.innerHTML = html;

    const fragment = templateElement.content;

    const refs: Record<string, Element> = {};

    fragment.querySelectorAll("[ref]").forEach((element) => {
      const key = element.getAttribute("ref");

      if (key) {
        refs[key] = element;
        element.removeAttribute("ref");
      }
    });

    const children: Component[] = context.__children.map(
      (child) => child.component,
    );

    context.__children.forEach((child) => {
      child.embed(fragment);
    });

    return {
      element: fragment.firstElementChild,
      refs,
      children,
    };
  }
}

export { TemplateBuilder, type ChildMeta };
