export const HOME_THEME_KEY = "ccelect-home-theme";
const ABOUT_THEME_KEY = "ccelect-about-theme";
export const HOME_THEME_EVENT = "ccelect:home-theme";

export type HomeTheme = "light" | "dark";

export function isZhHomePath(pathname = window.location.pathname) {
  return pathname === "/" || pathname === "";
}

export function isAboutPath(pathname = window.location.pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === "/about" || path === "/en/about" || path === "/ja/about";
}

export function isThemedPath(pathname = window.location.pathname) {
  return isZhHomePath(pathname) || isAboutPath(pathname);
}

export function readStoredHomeTheme(): HomeTheme {
  const about = isAboutPath();
  const fallback = about ? "light" : "dark";

  try {
    const stored = localStorage.getItem(about ? ABOUT_THEME_KEY : HOME_THEME_KEY);
    return stored === "light" || stored === "dark" ? stored : fallback;
  } catch {
    return fallback;
  }
}

export function currentHomeTheme(): HomeTheme {
  return document.documentElement.getAttribute("data-home-theme") === "light" ? "light" : "dark";
}

export function applyHomeTheme(theme?: HomeTheme): HomeTheme {
  const root = document.documentElement;

  if (!isThemedPath()) {
    root.removeAttribute("data-home-theme");
    return "dark";
  }

  const next = theme ?? readStoredHomeTheme();
  root.setAttribute("data-home-theme", next);
  return next;
}

export function setHomeTheme(theme: HomeTheme) {
  try {
    localStorage.setItem(isAboutPath() ? ABOUT_THEME_KEY : HOME_THEME_KEY, theme);
  } catch {
    // Ignore quota / private-mode failures; the in-page theme can still change.
  }

  const next = applyHomeTheme(theme);
  window.dispatchEvent(new CustomEvent(HOME_THEME_EVENT, { detail: next }));
  return next;
}

function themeToggleLabel(light: boolean) {
  const lang = document.documentElement.lang;

  if (lang.startsWith("ja")) {
    return light ? "暗い背景に切り替え" : "明るい背景に切り替え";
  }

  if (lang.startsWith("en")) {
    return light ? "Switch to dark background" : "Switch to light background";
  }

  return light ? "切換為黑色背景" : "切換為白色背景";
}

export function syncHomeThemeToggle(theme = currentHomeTheme()) {
  const themed = isThemedPath();
  const light = themed && theme === "light";

  document.querySelectorAll<HTMLButtonElement>("[data-home-theme-toggle]").forEach((button) => {
    button.hidden = !themed;
    button.setAttribute("aria-label", themeToggleLabel(light));
    button.dataset.homeThemeState = light ? "light" : "dark";
  });
}
