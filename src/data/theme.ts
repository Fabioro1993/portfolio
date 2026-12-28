export type Theme = "light" | "dark";

/** Se usa mientras el visitante no elija otro, sin mirar el modo del sistema. */
export const DEFAULT_THEME: Theme = "light";

export const THEME_STORAGE_KEY = "theme";

/** Se ejecuta en <head>, antes de pintar, para no mostrar un destello del tema claro. */
export const themeScript = `(function(){try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}})()`;
