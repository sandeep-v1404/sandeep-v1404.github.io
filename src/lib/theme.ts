/** localStorage key holding an explicit "light" | "dark" choice. */
export const THEME_KEY = "theme";

/**
 * Inline <head> script: runs before first paint so there is no flash of the
 * wrong theme. A stored choice wins, otherwise the OS preference.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;
