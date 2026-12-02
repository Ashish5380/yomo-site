// Website-only language setting. Does not import the authenticated app store.
let sessionLang = null;
export const getLang = () => {
  if (sessionLang) return sessionLang;
  try { return localStorage.getItem("yomo-site-lang") === "hinglish" ? "hinglish" : "en"; }
  catch { return "en"; }
};
export const setLang = lang => {
  sessionLang = lang === "hinglish" ? "hinglish" : "en";
  try { localStorage.setItem("yomo-site-lang", sessionLang); }
  catch { /* Private browsing still works for this page load. */ }
};
