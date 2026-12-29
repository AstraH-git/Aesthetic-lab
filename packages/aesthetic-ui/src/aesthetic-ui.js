const getRoot = () => document.documentElement;

/** Set the document theme to "light" or "dark". */
export function setTheme(theme) {
  if (!["light", "dark"].includes(theme)) {
    throw new TypeError('Aesthetic UI theme must be "light" or "dark".');
  }
  getRoot().setAttribute("data-theme", theme);
  try { localStorage.setItem("au-theme", theme); } catch { /* Storage may be unavailable. */ }
}

/** Toggle between light and dark themes. */
export function toggleTheme() {
  const next = getRoot().getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

/** Restore a previously saved theme, falling back to the system preference. */
export function initTheme() {
  let saved;
  try { saved = localStorage.getItem("au-theme"); } catch { /* Ignore storage restrictions. */ }
  const preferred = window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  setTheme(saved === "dark" || saved === "light" ? saved : preferred);
}

/** Show a temporary accessible toast. Returns a function that dismisses it. */
export function showToast(message, { tone = "info", duration = 3200 } = {}) {
  const toast = document.createElement("div");
  toast.className = `au-toast au-toast--${tone}`;
  toast.setAttribute("role", tone === "danger" ? "alert" : "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = String(message);
  Object.assign(toast.style, {
    position: "fixed", inset: "auto 1rem 1rem auto", zIndex: "9999",
    maxWidth: "min(26rem, calc(100vw - 2rem))", padding: ".85rem 1rem",
    border: "1px solid var(--au-border)", borderRadius: "var(--au-radius-md)",
    background: "var(--au-surface-raised)", color: "var(--au-text)",
    boxShadow: "var(--au-shadow-md)", font: "500 .9rem/1.4 var(--au-font-sans)"
  });
  document.body.append(toast);
  const timer = window.setTimeout(() => toast.remove(), Math.max(0, duration));
  return () => { window.clearTimeout(timer); toast.remove(); };
}
