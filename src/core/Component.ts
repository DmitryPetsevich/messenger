import { EventManager, type EventListType } from "./EventManager";
import { TemplateBuilder, type ChildMeta } from "./TemplateBuilder";

interface ComponentOwnProps extends Record<string, unknown> {
  __children?: ChildMeta[];
  __refs?: Record<string, Element>;
}

// Выбрал более привычное название Component вместо Block
abstract class Component<Props extends ComponentOwnProps = ComponentOwnProps> {
  static componentName: string;

  protected abstract template: string;

  protected props: Props;

  protected events: EventListType = {};

  protected refs: Record<string, Element> = {};

  protected children: Component[] = [];

  private domElement: Element | null = null;

  private eventManager = new EventManager();
  private templateBuilder = new TemplateBuilder();

  constructor(props: Props = {} as Props) {
    this.props = props;
  }

  protected componentDidMount(): void {}

  private mountComponent(): void {
    this.eventManager.setEvents(this.events);
    this.eventManager.addListeners(this.domElement);
    this.componentDidMount();
  }

  protected componentWillUnmount(): void {}

  private unmountComponent(): void {
    if (this.domElement) {
      [...this.children].reverse().forEach((child) => child.unmountComponent());
      this.componentWillUnmount();
      this.eventManager.removeListeners(this.domElement);
    }
  }

  protected render(): void {
    this.unmountComponent();

    const { element, refs, children } = this.templateBuilder.build(
      this.template,
      this.props,
    );

    if (this.domElement && element) {
      this.domElement.replaceWith(element);
    }

    this.domElement = element;
    this.refs = refs;
    this.children = children;

    this.mountComponent();
  }

  public element(): Element | null {
    if (!this.domElement) {
      this.render();
    }

    return this.domElement;
  }

  public setProps(props: Partial<Props>): void {
    if (!props) return;

    Object.assign(this.props, props);

    this.render();
  }
}

export default Component;
