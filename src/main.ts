import type Component from "@/core/Component";

import registerComponent from "@/utils/registerComponent";
import registerHelpers from "@/utils/registerHelpers";

import { AuthLayout } from "@/layouts/auth-layout";
import { ErrorLayout } from "@/layouts/error-layout";
import { ProfileLayout } from "@/layouts/profile-layout";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Button } from "@/components/button";
import { ChatFeed } from "@/components/chat-feed";
import { ChatList } from "@/components/chat-list";
import { Form } from "@/components/form";
import { Input } from "@/components/input";
import { Message } from "@/components/message";
import { TextField } from "@/components/text-field";

import { ChatsPage } from "@/pages/chats";
import { HomePage } from "@/pages/home";
import { ProfilePage } from "@/pages/profile";
import { ProfilePasswordPage } from "@/pages/profile-password";
import { ProfileSettingsPage } from "@/pages/profile-settings";
import { SignInPage } from "@/pages/sign-in";
import { SignUpPage } from "@/pages/sign-up";
import { NotFoundPage } from "@/pages/not-found";
import { ServerErrorPage } from "@/pages/server-error";

import { AuthModel } from "@/models/AuthModel";
import { ChatsModel } from "@/models/ChatsModel";
import { UserModel } from "@/models/UserModel";
import { AuthController } from "@/controllers/AuthController";
import { ChatsController } from "@/controllers/ChatsController";
import { UserController } from "@/controllers/UserController";

import "styles/style.scss";

registerComponent(AuthLayout);
registerComponent(ErrorLayout);
registerComponent(ProfileLayout);

registerComponent(Avatar);
registerComponent(Badge);
registerComponent(Button);
registerComponent(ChatFeed);
registerComponent(ChatList);
registerComponent(Form);
registerComponent(Input);
registerComponent(Message);
registerComponent(TextField);

registerHelpers();

const authModel = new AuthModel();
const chatsModel = new ChatsModel();
const userModel = new UserModel();

const routes: Record<string, () => Component> = {
  "/": () => new HomePage(),
  "/sign-in": () => {
    const page = new SignInPage();
    const controller = new AuthController(page, authModel);
    page.setController(controller);
    return page;
  },
  "/sign-up": () => {
    const page = new SignUpPage();
    const controller = new AuthController(page, authModel);
    page.setController(controller);
    return page;
  },
  "/profile": () => new ProfilePage(),
  "/profile-password": () => {
    const page = new ProfilePasswordPage();
    const controller = new UserController(page, userModel);
    page.setController(controller);
    return page;
  },
  "/profile-settings": () => {
    const page = new ProfileSettingsPage();
    const controller = new UserController(page, userModel);
    page.setController(controller);
    return page;
  },
  "/chats": () => {
    const page = new ChatsPage();
    const controller = new ChatsController(page, chatsModel);
    page.setController(controller);
    controller.init();
    return page;
  },
  "/not-found": () => new NotFoundPage(),
  "/server-error": () => new ServerErrorPage(),
};

const renderApp = () => {
  const path = window.location.pathname;
  const renderPage = routes[path] || (() => new NotFoundPage());

  const app = document.querySelector<HTMLDivElement>("#app");

  if (app) {
    const page = renderPage();

    app.innerHTML = "";
    const element = page.element();
    if (element) {
      app.append(element);
    }
  }
};

document.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const link = target.closest("a");
  const href = link?.getAttribute("href");

  if (link && href) {
    event.preventDefault();
    window.history.pushState({}, "", href);
    renderApp();
  }
});

window.addEventListener("popstate", renderApp);

renderApp();
