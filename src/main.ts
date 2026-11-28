import { registerAvatar } from "./components/avatar";
import { registerBadge } from "./components/badge";
import { registerButton } from "./components/button";
import { registerTextfield } from "./components/text-field";
import { registerSettingField } from "./components/setting-field";
import { registerForm } from "./components/form";
import { registerChatList } from "./components/chat-list";

import { registerAuthLayout } from "./layouts/auth-layout";
import { registerErrorLayout } from "./layouts/error-layout";
import { registerProfileLayout } from "./layouts/profile-layout";

import { renderHome } from "./pages/home";
import { renderSignIn } from "./pages/sign-in";
import { renderSignUp } from "./pages/sign-up";
import { renderProfile } from "./pages/profile";
import { renderProfilePassword } from "./pages/profile-password";
import { renderProfileSettings } from "./pages/profile-settings";
import { renderChats } from "./pages/chats";
import { render404Page } from "./pages/not-found";
import { renderServerErrorPage } from "./pages/server-error";

import { registerHelpers } from "./utils/registerHelpers";

import "styles/style.scss";

registerHelpers();

registerAvatar();
registerBadge();
registerButton();
registerTextfield();
registerSettingField();
registerForm();
registerChatList();

registerAuthLayout();
registerErrorLayout();
registerProfileLayout();

const routes: Record<string, () => string> = {
  "/": renderHome,
  "/sign-in": renderSignIn,
  "/sign-up": renderSignUp,
  "/profile": renderProfile,
  "/profile-password": renderProfilePassword,
  "/profile-settings": renderProfileSettings,
  "/chats": renderChats,
  "/not-found": render404Page,
  "/server-error": renderServerErrorPage,
};

const renderApp = () => {
  const path = window.location.pathname;
  const renderPage = routes[path] || render404Page;

  const app = document.querySelector<HTMLDivElement>("#app");

  if (app) {
    app.innerHTML = renderPage();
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
