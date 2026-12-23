export const THEME_KEY = "yue-nor-theme";
export type Theme = "light" | "dark";

/** Colours of the browser bar, matching --color-cream-50 in each theme. */
export const THEME_COLOR: Record<Theme, string> = { light: "#fcf6eb", dark: "#0e2133" };

/**
 * Runs in <head> before the first paint: uses the saved choice, otherwise the
 * device setting, and sets html[data-theme] so the wrong theme never flashes.
 */
export const THEME_SCRIPT = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem('${THEME_KEY}');}catch(e){}
if(t!=='light'&&t!=='dark'){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}
d.setAttribute('data-theme',t);
function bar(){var c=${JSON.stringify(THEME_COLOR)}[t];document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.removeAttribute('media');m.setAttribute('content',c);});}
bar();document.addEventListener('DOMContentLoaded',bar);})();`;
