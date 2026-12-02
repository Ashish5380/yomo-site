// Pages-only adapter. The server app owns auth, consent and personal data.
import { createWebsite } from "./website_design.js?v=__DESIGN_JS_HASH__";
import { getLang, setLang } from "./i18n.js?v=__I18N_HASH__";

const APP = "https://ashish-optiplex-3050.tailc5a2c0.ts.net:8443";
let site;
const navigate = hash => { location.href = `${APP}/${hash}`; };
const mount = () => {
  const target = document.getElementById("website-root");
  if (!target) return;
  const position = site?.scroll.scrollTop || 0;
  const restoreFocus = document.activeElement?.id === "landing-lang";
  const next = createWebsite({
    start: () => navigate("#route=login"),
    login: () => navigate("#route=login"),
    invite: () => navigate("#route=pair"),
    privacy: () => { location.href = `${APP}/privacy`; },
    language: () => { setLang(getLang() === "en" ? "hinglish" : "en"); mount(); },
  });
  // Build before replacing the fallback: an import/render failure leaves real content.
  site?.dispose();
  site = next;
  target.replaceChildren(next.root);
  next.scroll.scrollTop = position;
  if (restoreFocus) target.querySelector("#landing-lang")?.focus();
  else if (location.hash) {
    const section = target.querySelector(`#${CSS.escape(location.hash.slice(1))}`);
    if (section) next.scroll.scrollTop = section.offsetTop - 68;
  }
};
try { mount(); }
catch (error) { console.error("Yomo website enhancement unavailable; static content remains.", error); }
window.addEventListener("pagehide", () => site?.dispose());
document.addEventListener("visibilitychange", () => { if (document.hidden) site?.dispose(); });
