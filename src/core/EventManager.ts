type EventListType = Partial<
  Record<keyof HTMLElementEventMap, (e: Event) => void>
>;

class EventManager {
  private events: EventListType;

  constructor(events: EventListType = {}) {
    this.events = events;
  }

  public setEvents(events: EventListType): void {
    this.events = events;
  }

  public addListeners(element: Element | null): void {
    if (element) {
      Object.entries(this.events).forEach(([eventName, handler]) => {
        if (typeof handler === "function") {
          element.addEventListener(eventName, handler);
        }
      });
    }
  }

  public removeListeners(element: Element | null): void {
    if (element) {
      Object.entries(this.events).forEach(([eventName, handler]) => {
        if (typeof handler === "function") {
          element.removeEventListener(eventName, handler);
        }
      });
    }
  }
}

export { EventManager, type EventListType };
