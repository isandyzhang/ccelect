export const HOME_THEME_KEY = "ccelect-home-theme";
export const HOME_THEME_EVENT = "ccelect:home-theme";

export type HomeTheme = "light" | "dark";

export function isZhHomePath(pathname = window.location.pathname) {
  return pathname === "/" || pathname === "";
}

export function readStoredHomeTheme(): HomeTheme {
  try {
    return localStorage.getItem(HOME_THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

export function currentHomeTheme(): HomeTheme {
  return document.documentElement.getAttribute("data-home-theme") === "light" ? "light" : "dark";
}

export function applyHomeTheme(theme?: HomeTheme): HomeTheme {
  const root = document.documentElement;

  if (!isZhHomePath()) {
    root.removeAttribute("data-home-theme");
    return "dark";
  }

  const next = theme ?? readStoredHomeTheme();
  root.setAttribute("data-home-theme", next);
  return next;
}

export function setHomeTheme(theme: HomeTheme) {
  try {
    localStorage.setItem(HOME_THEME_KEY, theme);
  } catch {
    // Ignore quota / private-mode failures; the in-page theme can still change.
  }

  const next = applyHomeTheme(theme);
  window.dispatchEvent(new CustomEvent(HOME_THEME_EVENT, { detail: next }));
  return next;
}

export function syncHomeThemeToggle(theme = currentHomeTheme()) {
  const onHome = isZhHomePath();
  const light = onHome && theme === "light";

  document.querySelectorAll<HTMLButtonElement>("[data-home-theme-toggle]").forEach((button) => {
    button.hidden = !onHome;
    button.setAttribute("aria-pressed", String(light));
    button.setAttribute("aria-label", light ? "切換為黑色背景" : "切換為白色背景");
    button.dataset.theme = light ? "light" : "dark";
  });
}
