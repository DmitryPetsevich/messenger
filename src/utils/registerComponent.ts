import Handlebars from "handlebars";
import type Component from "@/core/Component";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ComponentClass = (new (props: any) => Component<any>) & {
  componentName: string;
};

let uniqueId = 0;

function registerComponent(ComponentItem: ComponentClass) {
  Handlebars.registerHelper(
    ComponentItem.componentName,
    function ({ hash, data }: Handlebars.HelperOptions) {
      const dataAttribute = `data-component-hbs-id="${++uniqueId}"`;
      const component = new ComponentItem(hash);

      if ("ref" in hash) {
        data.root.__refs = data.root.__refs || {};

        data.root.__refs[hash.ref] = component.element();
      }

      data.root.__children = data.root.__children || [];

      data.root.__children.push({
        component,
        embed(node: DocumentFragment) {
          const placeholder = node.querySelector(`[${dataAttribute}]`);
          if (!placeholder) {
            throw new Error(
              `Can't find data-id for component ${ComponentItem.componentName}`,
            );
          }

          const element = component.element();

          if (element) {
            placeholder.replaceWith(element);
          }
        },
      });

      return `<div ${dataAttribute}></div>`;
    },
  );
}

export default registerComponent;
