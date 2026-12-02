// Public website composition. Only this landing route uses these samples; no demo value enters the ledger.
import { h } from "./dom.js?v=1b9e608b0149";
import { getLang } from "./i18n.js?v=5d366a41245b";

const x = (tag, cls, ...children) => h(tag, cls ? { class: cls } : null, ...children);
const txt = (tag, cls, text) => x(tag, cls, text);
const fmt = n => `₹${n.toLocaleString("en-IN")}`;
const pill = (text, action, cls = "") => h("button", { type: "button", class: `web-btn ${cls}`, onclick: action }, text);
const section = (id, cls, ...children) => h("section", { id, class: `web-section ${cls}` }, ...children);
const heading = (eyebrow, title, muted) => x("div", "web-heading", txt("span", "web-eyebrow", eyebrow), x("h2", "", title, muted ? txt("span", "web-muted", ` ${muted}`) : null));
const isHi = () => getLang() === "hinglish";

// The app's language setting is Hinglish; voice selection is independent and opt-in.
// Keep recorded transcripts verbatim, so displayed speech matches the supplied clips.
const HINGLISH = {
  "How it works": "Kaise kaam karta hai", "Features": "Features", "Pricing": "Plans", "Security": "Suraksha",
  "Log in": "Log in", "Get started": "Shuru karo", "I have an invite link": "Mere paas invite link hai",
  "PRIVATE BETA · INDIA": "PRIVATE BETA · INDIA", "Give your money ": "Paise ko ", "some room.": "thodi jagah do.",
  "Understand what you spent, what's coming up and what you can afford, using records you choose to connect.": "Jo records tum connect karte ho, unse dekho kya kharch hua, kya due hai aur kya afford kar sakte ho.",
  "Try the sample ledger": "Sample ledger dekho", "A read-only companion. No bank password required.": "Sirf padhne wala saathi. Bank password nahi chahiye.",
  "READS THE RECORDS YOU CHOOSE": "SIRF TUMHARE CHUNE RECORDS", "Forwarded bank alerts": "Forward kiye bank alerts", "Uploaded statements": "Upload kiye statements",
  "Supported broker holdings": "Supported broker holdings", "CAS files": "CAS files", "SEE IT WORK": "DEKHO KAISE CHALTA HAI",
  "Money ": "Paisa ", "makes ": "samajh ", "sense ": "aata ", "when ": "hai ", "the ": "jab ", "answer ": "jawab ", "shows ": "dikhaye ", "its ": "apna ", "working. ": "hisaab. ",
  "Explore examples, then use your own records in the app.": "Pehle sample dekho, phir app mein apne records use karo.",
  "TRY IT · SAMPLE LEDGER": "TRY IT · SAMPLE LEDGER", "Pick a question.": "Sawaal chuno.", " See the working.": " Hisaab dekho.",
  "These figures are illustrative, not pulled from your account.": "Yeh sirf misaal hai, tumhare account se nahi aaya.",
  "KNOW YOUR MONEY": "APNA PAISA SAMJHO", "Tap a spend.": "Kharch chuno.", " See what it adds up to.": " Pura hisaab dekho.",
  "Adjust how often you would keep it. A hypothetical cut is not money saved until you make it.": "Kitni baar rakhoge, badal ke dekho. Sirf plan karne se bachat nahi hoti.",
  "Sample ledger. Yomo cannot cancel a subscription for you.": "Sample ledger. Yomo tumhare liye subscription cancel nahi kar sakta.",
  "VOICE PREVIEW": "AWAAZ KA SAMPLE", "A question.": "Ek sawaal.", " In your language.": " Apni bhaasha mein.",
  "Hear one supplied example in English or Hindi. This preview does not listen, record, transcribe or answer your own question.": "English ya Hindi mein ek recorded misaal suno. Yeh preview tumhe nahi sunta, record nahi karta aur tumhare sawaal ka jawab nahi deta.",
  "BUILT FOR INDIAN MONEY": "INDIAN MONEY KE LIYE", "Your spending and your questions.": "Tumhara kharch, tumhare sawaal.", " In one view.": " Ek jagah.",
  "Notice the debits you stopped noticing.": "Woh regular debits dekho jo nazar se chhoot gaye.", "Know what is left after bills.": "Bills ke baad kitna bacha, dekho.",
  "Portfolio context.": "Portfolio ka context.", "Tax comparison.": "Tax ki tulna.", "Three steps.": "Teen kadam.", " No bank password.": " Bank password nahi.",
  "Choose a source": "Source chuno", "Review what was read": "Padhe gaye records check karo", "Ask a question": "Sawaal poochho",
  "YOUR DATA": "TUMHARA DATA", "Read the records you choose.": "Wahi records padho jo tum chuno.", " Not your bank password.": " Bank password nahi.",
  "Read the privacy policy": "Privacy policy padho", "Start free.": "Free se shuru.", " Paid plans are planned.": " Paid plans abhi planned hain.",
  "Monthly": "Mahina", "Yearly": "Saal", "No checkout available": "Abhi payment nahi", "The questions worth asking.": "Zaroori sawaal.", " Answered plainly.": " Seedhe jawab.",
  "Give your money": "Paise ko", "Begin in the actual Yomo app. No email form on this page and no invitation is sent from this preview.": "Asli Yomo app mein shuru karo. Is page par email form nahi hai aur koi invite nahi bheja jaata.",
  "Privacy": "Privacy", "Read-only money context for India. Illustrations here are not your account and are not financial advice.": "India ke liye read-only money context. Yeh misaalein tumhara account nahi aur financial advice nahi hain.",
  "Can I afford Goa this month?  ↗": "Is mahine Goa afford kar sakta hoon?  ↗",
  "Dinner at Bastian this weekend?  ↗": "Is weekend Bastian mein dinner?  ↗",
  "Which tax regime costs less?  ↗": "Kaunsa tax regime sasta hai?  ↗",
  "SAMPLE LEDGER · NOT YOUR ACCOUNT": "SAMPLE LEDGER · TUMHARA ACCOUNT NAHI",
  "Not yet. This sample trip exceeds the sample safe-to-spend amount.": "Abhi nahi. Sample trip ka kharcha sample safe-to-spend se zyada hai.",
  "In this sample only, the estimated weekend pool covers dinner after an electricity bill is set aside.": "Sirf is sample mein bijli ka bill alag rakhne ke baad dinner weekend pool mein fit hota hai.",
  "A planned tax comparison, not a current tax calculation or advice.": "Planned tax comparison, abhi tumhara tax calculation ya advice nahi.",
  "The gap is not an instruction to spend after payday. Recheck bills, evidence and the trip cost then.": "Yeh gap payday ke baad kharch karne ki permission nahi. Tab bills aur trip ka kharcha dobara check karo.",
  "Illustrative headroom, not your available balance or permission to spend.": "Sirf misaal, tumhara available balance ya kharch ki permission nahi.",
  "Pro concept · coming soon. The sample omits your actual deductions and filing context.": "Pro concept · coming soon. Sample mein tumhare deductions aur filing context nahi hain.",
  "Trip estimate": "Trip ka andaaza", "Less: sample safe to spend": "Ghatao: sample safe to spend", "Gap": "Farq", "Weekend pool": "Weekend pool", "Electricity bill": "Bijli ka bill",
  "Remaining pool": "Bacha hua pool", "Illustrative old regime": "Sample old regime", "Illustrative new regime": "Sample new regime", "Difference": "Farq",
  "You asked: Can I afford Goa this month?": "Tumne poochha: Is mahine Goa afford kar sakta hoon?",
  "You asked: Dinner at Bastian this weekend?": "Tumne poochha: Is weekend Bastian mein dinner?",
  "You asked: Which tax regime costs less?": "Tumne poochha: Kaunsa tax regime sasta hai?",
  "ILLUSTRATIVE ANSWER": "SAMPLE JAWAB", "Question": "Sawaal", "Sample answer": "Sample jawab",
  "Illustrative recurring charges, not savings. Only you can choose to cancel them.": "Yeh sample recurring charges hain, bachat nahi. Cancel karna tumhara faisla hai.",
  "Yomo's in-app safe-to-spend view explains the inputs and freshness of your own estimate.": "App ka safe-to-spend tumhare estimate ke inputs aur data ki freshness dikhata hai.",
  "See supported holdings alongside spending, subject to the records you connect.": "Jo supported holdings connect karte ho unhe kharch ke saath dekho.",
  "Old versus new regime is a concept preview, not a tax filing result or advice.": "Old vs new regime ek concept preview hai, filing result ya tax advice nahi.",
  "Forward bank alerts or upload supported records; other available sources depend on your setup.": "Bank alerts forward karo ya supported records upload karo; baaki sources setup par depend karte hain.",
  "Check dates, merchants and categories. Correct a record if it needs correction.": "Date, merchant aur category check karo. Zaroorat ho to record sudharo.",
  "Yomo explains the answer from your records, with math and limitations shown.": "Yomo tumhare records se jawab, hisaab aur limitations dikhata hai.",
  "Yomo is a read-only companion. It does not move money, place orders or require bank credentials.": "Yomo read-only saathi hai. Paise move ya orders place nahi karta; bank credentials nahi chahiye.",
  "Start with the available free experience.": "Available free experience se shuru karo.",
  "An expanded everyday picture, if released.": "Agar release hua to rozmarra ka bada picture.",
  "Tax and planning concepts, if released.": "Agar release hua to tax aur planning concepts.",
  "Plus and Pro prices are planned, not a charge or an entitlement. Availability and scope may change.": "Plus aur Pro prices planned hain; koi charge ya entitlement nahi. Availability badal sakti hai.",
  "Does Yomo need my bank password?": "Kya Yomo ko bank password chahiye?",
  "No. The available import routes use the records you choose to provide; Yomo does not ask for your bank login.": "Nahi. Available import routes tumhare diye records padhte hain; Yomo bank login nahi maangta.",
  "Can Yomo move my money?": "Kya Yomo mere paise move kar sakta hai?",
  "No. It is a read-only money companion, not a payment or trading service.": "Nahi. Yeh read-only money saathi hai, payment ya trading service nahi.",
  "Are the numbers on this page mine?": "Kya is page ke numbers mere hain?",
  "No. Every amount on this page is from an illustrative sample ledger. Your app figures depend on your own records and their freshness.": "Nahi. Is page ke amounts sample ledger se hain. App ke figures tumhare records aur freshness par depend karte hain.",
  "Does the voice preview listen to me?": "Kya voice preview meri baat sunta hai?",
  "No. These are supplied recordings you can play explicitly. The app does not enable a microphone here.": "Nahi. Yeh supplied recordings hain, jo sirf click karne par bajti hain. Yahan mic on nahi hota.",
  "Can it cancel a subscription?": "Kya yeh subscription cancel kar sakta hai?",
  "No. Yomo can surface repeated charges from records; you decide whether to keep or cancel them elsewhere.": "Nahi. Yomo records mein repeated charges dikhata hai; rakhna ya cancel karna tumhara faisla hai.",
  "How can I control my data?": "Apna data kaise control karun?",
  "Review the privacy page and use the app's data controls to export or delete your records.": "Privacy page dekho aur app ke data controls se records export ya delete karo.",
  "PACING · IN THE APP": "PACING · APP MEIN", "A daily runway with its inputs.": "Daily runway aur uske inputs.",
  "Review your upcoming bills, essentials and remaining days before treating a daily estimate as available money.": "Daily estimate ko available paisa maan ne se pehle due bills, essentials aur bache din check karo.",
  "Records & freshness": "Records aur freshness", "− Bills & essentials": "− Bills aur essentials", "÷ Days left": "÷ Bache din",
  "Your app values depend on your connected records, not this sample page.": "App values tumhare connected records par depend karte hain, is sample page par nahi.",
  "TAX · PLANNED PRO CONCEPT": "TAX · PLANNED PRO CONCEPT", "Compare the regimes, show the difference.": "Regimes compare karo, farq dekho.",
  "Sample old regime": "Sample old regime", "Less: sample new regime": "Ghatao: sample new regime", "Illustrative difference": "Sample farq",
  "Not your tax return, recommendation or a live Pro feature.": "Yeh tumhara tax return, recommendation ya live Pro feature nahi hai.",
  "Honest about habits. Still shows the math.": "Aadat ki seedhi baat. Hisaab phir bhi saaf.",
  "Sample ledger. Tone is optional; the arithmetic is the point.": "Sample ledger. Tone optional hai; hisaab zaroori hai.",
};
function translateSurface(root) {
  if (!isHi()) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest(".web-voice-card")) continue;
    if (Object.hasOwn(HINGLISH, node.nodeValue)) node.nodeValue = HINGLISH[node.nodeValue];
  }
}

// Each scenario is a prospective illustration, not booked savings or a transaction edit.
export const SPENDS = Object.freeze([
  { name: "Third Wave Coffee", kind: "Dining", unit: 340, observed: 9, defaultCount: 5 },
  { name: "Late-night food orders", kind: "After 11 PM", unit: 370, observed: 11, defaultCount: 6 },
  { name: "Astrology app", kind: "Subscription", unit: 399, observed: 1, defaultCount: 0 },
  { name: "Cab rides", kind: "Travel", unit: 455, observed: 8, defaultCount: 5 },
]);
export function scenario(item, count) {
  const retained = Math.max(0, Math.min(item.observed, Math.trunc(Number(count) || 0)));
  const monthly = (item.observed - retained) * item.unit;
  return { retained, monthly, annual: monthly * 12 };
}
const QUESTIONS = [
  { q: "Can I afford Goa this month?", verdict: "Not yet. This sample trip exceeds the sample safe-to-spend amount.", rows: [["Trip estimate", "₹18,000"], ["Less: sample safe to spend", "−₹12,450"], ["Gap", "₹5,550"]], note: "The gap is not an instruction to spend after payday. Recheck bills, evidence and the trip cost then." },
  { q: "Dinner at Bastian this weekend?", verdict: "In this sample only, the estimated weekend pool covers dinner after an electricity bill is set aside.", rows: [["Weekend pool", "₹4,820"], ["Electricity bill", "−₹1,420"], ["Remaining pool", "₹3,400"]], note: "Illustrative headroom, not your available balance or permission to spend." },
  { q: "Which tax regime costs less?", verdict: "A planned tax comparison, not a current tax calculation or advice.", rows: [["Illustrative old regime", "₹1,84,320"], ["Illustrative new regime", "−₹1,42,408"], ["Difference", "₹41,912"]], note: "Pro concept · coming soon. The sample omits your actual deductions and filing context." },
];
const FAQ = [
  ["Does Yomo need my bank password?", "No. The available import routes use the records you choose to provide; Yomo does not ask for your bank login."],
  ["Can Yomo move my money?", "No. It is a read-only money companion, not a payment or trading service."],
  ["Are the numbers on this page mine?", "No. Every amount on this page is from an illustrative sample ledger. Your app figures depend on your own records and their freshness."],
  ["Does the voice preview listen to me?", "No. These are supplied recordings you can play explicitly. The app does not enable a microphone here."],
  ["Can it cancel a subscription?", "No. Yomo can surface repeated charges from records; you decide whether to keep or cancel them elsewhere."],
  ["How can I control my data?", "Review the privacy page and use the app's data controls to export or delete your records."],
];
const prices = { monthly: { plus: 399, pro: 899, suffix: "/ month" }, yearly: { plus: 3990, pro: 7999, suffix: "/ year" } };

export function createWebsite({ start, invite, login, privacy, replay, close, language }) {
  let selected = 0, billing = "monthly", voiceLang = "en", voiceIndex = 0, audio = null, playbackToken = 0;
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const counts = SPENDS.map(item => item.defaultCount);
  const stop = () => {
    playbackToken++;
    if (audio) { audio.pause(); audio.removeAttribute("src"); audio.load(); audio.remove(); audio = null; }
    if (playButton) { playButton.textContent = "Play sample with sound"; playButton.setAttribute("aria-pressed", "false"); }
    if (voiceCard) voiceCard.classList.remove("is-playing");
    if (voiceWave) voiceWave.classList.remove("is-playing");
  };
  let playButton, voiceCard, voiceWave;
  motionQuery.addEventListener("change", stop);
  const jump = id => { stop(); const el = root.querySelector(`#${id}`); if (el) scroll.scrollTo({ top: el.offsetTop - 68, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); };
  const nav = (label, id) => pill(label, () => jump(id), "web-navlink");
  const inviteButton = (label = "Get started") => pill(label, start, "web-light");

  const pageLink = (label, href) => h("a", { class: "web-btn web-navlink", href }, label);
  const mobileMenu = x("nav", "web-mobile-menu", nav("How it works", "how"), nav("Features", "features"), pageLink("Pricing", "pricing.html"), pageLink("Security", "security.html"), pageLink("About", "about.html"));
  mobileMenu.id = "web-mobile-menu";
  mobileMenu.hidden = true;
  const menuButton = h("button", { type: "button", class: "web-menu-toggle", "aria-label": "Toggle menu", "aria-controls": "web-mobile-menu", "aria-expanded": "false", onclick: e => {
    mobileMenu.hidden = !mobileMenu.hidden;
    e.currentTarget.setAttribute("aria-expanded", String(!mobileMenu.hidden));
  } }, "☰");
  mobileMenu.querySelectorAll("button").forEach(button => button.addEventListener("click", () => { mobileMenu.hidden = true; menuButton.setAttribute("aria-expanded", "false"); }));
  const header = x("header", "web-header",
    h("button", { type: "button", class: "web-logo", onclick: () => jump("scene"), "aria-label": "Yomo home" }, txt("b", "web-mark", "Y"), " Yomo", txt("span", "web-logo-sub", " Finance")),
    x("nav", "web-nav", h("span", { class: "sr-only" }, "Sections"), nav("How it works", "how"), nav("Features", "features"), pageLink("Pricing", "pricing.html"), pageLink("Security", "security.html"), pageLink("About", "about.html")),
    x("div", "web-header-end", replay ? pill("Close", close, "web-line") : login ? pill("Log in", login, "web-line") : null, inviteButton("Get started"), menuButton));

  const scenePhone = x("div", "web-phone", x("div", "web-notch"),
    x("div", "web-phone-top", txt("span", "", "Good evening"), txt("span", "web-mono", "SAMPLE LEDGER")),
    txt("p", "web-bubble web-question", "Can I afford dinner out this weekend?"),
    x("div", "web-dots", txt("i", "", ""), txt("i", "", ""), txt("i", "", "")),
    x("div", "web-bubble web-answer", txt("span", "web-eyebrow", "ILLUSTRATIVE ANSWER"), txt("p", "", "Weekend pool ₹4,820 − electricity bill ₹1,420 = ₹3,400 remaining in this example.")),
    txt("div", "web-phone-input", "Ask me anything…"), txt("div", "web-phone-tabs web-mono", "SPEND     ASK YOMO     PLAN"));
  const scene = section("scene", "web-scene",
    x("div", "web-scene-sticky", x("div", "web-aurora web-aurora-one"), x("div", "web-aurora web-aurora-two"),
      x("div", "web-hero", x("span", "web-kicker", txt("i", "web-pulse", ""), "PRIVATE BETA · INDIA"), x("h1", "", "Give your money ", txt("em", "", "some room.")),
        txt("p", "", "Understand what you spent, what's coming up and what you can afford, using records you choose to connect."),
        x("div", "web-actions", inviteButton("Get started"), pill("Try the sample ledger", () => jump("ask"), "web-outline")),
        txt("small", "", "A read-only companion. No bank password required.")),
      x("div", "web-phone-stage", txt("div", "web-orbit web-orbit-left", "Sample bills · set aside"), scenePhone, txt("div", "web-orbit web-orbit-right", "Sample weekend pool · ₹4,820")),
      txt("p", "web-scene-caption", "ASK IN PLAIN WORDS  /  SEE THE ARITHMETIC")));

  const sourceNames = ["Forwarded bank alerts", "Uploaded statements", "CSV records", "Supported broker holdings", "CAS files"];
  const sources = section("sources", "web-sources web-paper", txt("span", "web-eyebrow", "READS THE RECORDS YOU CHOOSE"),
    x("div", "web-marquee", x("div", "web-marquee-track", sourceNames.map(name => txt("span", "", name)),
      h("span", { "aria-hidden": "true", class: "web-marquee-copy" }, sourceNames.map(name => txt("span", "", name))))));

  const askChoices = x("div", "web-ask-choices");
  const askAnswer = h("div", { class: "web-ask-answer", "aria-live": "polite", "aria-atomic": "true" });
  function paintAsk() {
    for (const [i, button] of [...askChoices.children].entries()) button.setAttribute("aria-pressed", String(i === selected));
    const q = QUESTIONS[selected];
    askAnswer.replaceChildren(txt("span", "web-eyebrow", "SAMPLE LEDGER · NOT YOUR ACCOUNT"), txt("p", "web-ask-query", `You asked: ${q.q}`), txt("h3", "", q.verdict),
      x("div", "web-arithmetic", q.rows.map(([label, value]) => x("div", "", txt("span", "", label), txt("strong", "web-mono", value)))), txt("p", "web-disclaimer", q.note));
    translateSurface(askAnswer);
    askAnswer.classList.remove("web-retrigger"); void askAnswer.offsetWidth; askAnswer.classList.add("web-retrigger");
  }
  QUESTIONS.forEach((q, i) => askChoices.append(pill(`${q.q}  ↗`, () => { stop(); selected = i; paintAsk(); }, "web-choice")));
  const ask = section("ask", "web-paper web-ask web-wrap", x("div", "web-ask-left", heading("TRY IT · SAMPLE LEDGER", "Pick a question.", "See the working."), txt("p", "", "These figures are illustrative, not pulled from your account."), askChoices), askAnswer);
  paintAsk();

  const spendButtons = x("div", "web-spend-list");
  const spendTitle = txt("h3", "web-spend-title", ""), spendLabel = txt("span", "", ""), spendCount = txt("b", "web-mono", ""), spendMonthly = txt("strong", "web-mono web-spend-total", ""), spendAnnual = txt("b", "web-mono", ""), spendFormula = txt("p", "web-mono web-formula", "");
  const spendAnnouncement = h("span", { class: "sr-only", role: "status", "aria-live": "polite", "aria-atomic": "true" });
  const bars = x("div", "web-spend-bars", Array.from({length: 12}, (_, i) => x("i", `web-bar-${i % 4}`)));
  function paintSpend() {
    const item = SPENDS[selectedSpend], result = scenario(item, counts[selectedSpend]);
    [...spendButtons.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === selectedSpend)));
    spendTitle.textContent = `${item.observed} ${item.name} spends · ${fmt(item.observed * item.unit)} this month`;
    spendLabel.textContent = `Keep how many per month? (${item.kind})`;
    spendCount.textContent = String(result.retained);
    spendMonthly.textContent = fmt(result.monthly);
    spendAnnual.textContent = fmt(result.annual);
    spendFormula.textContent = `(${item.observed} − ${result.retained}) × ${fmt(item.unit)} = ${fmt(result.monthly)} / month`;
    if (spendAnnouncement.isConnected) spendAnnouncement.textContent = `${item.name}: keep ${result.retained} of ${item.observed}; potential reduction ${fmt(result.monthly)} per month, not booked savings.`;
    bars.classList.toggle("web-zero", !result.monthly);
    spendTitle.classList.remove("web-retrigger"); void spendTitle.offsetWidth; spendTitle.classList.add("web-retrigger");
  }
  let selectedSpend = 0;
  SPENDS.forEach((item, i) => spendButtons.append(pill(`${item.name} · ${fmt(item.observed * item.unit)} / month`, () => { selectedSpend = i; paintSpend(); }, "web-spend-choice")));
  const know = section("know", "web-dark web-know", x("div", "web-wrap web-know-grid",
    x("div", "", heading("KNOW YOUR MONEY", "Tap a spend.", "See what it adds up to."), txt("p", "", "Adjust how often you would keep it. A hypothetical cut is not money saved until you make it."), spendButtons, txt("small", "web-disclaimer", "Sample ledger. Yomo cannot cancel a subscription for you.")),
    x("div", "web-spend-phone", txt("span", "web-eyebrow", "YOMO / WHAT-IF · SAMPLE"), spendTitle,
      x("div", "web-spend-control", spendLabel, x("div", "", pill("−", () => { counts[selectedSpend]--; paintSpend(); }, "web-step"), spendCount, pill("+", () => { counts[selectedSpend]++; paintSpend(); }, "web-step"))),
      x("div", "web-result", txt("span", "web-eyebrow", "POTENTIAL REDUCTION · NOT BOOKED SAVINGS"), spendMonthly, txt("span", "", "a month"), x("p", "", spendAnnual, " / year if sustained"), spendFormula),
      txt("span", "web-eyebrow", "ILLUSTRATIVE MONTHS"), bars, spendAnnouncement)));
  paintSpend();

  voiceCard = x("div", "web-voice-card");
  const voiceQuestion = txt("p", "web-voice-question", ""), voiceAnswer = txt("p", "web-voice-answer", ""), voiceMath = txt("p", "web-mono", "");
  // Verbatim supplied recordings. Each question is manually selected; none is a live user result.
  const voiceCopy = {
    en: [
      ["\"Hey Yomo, can I afford eating out this weekend?\"", "Yes. Dinner at about ₹1,500 fits your ₹3,400 weekend budget. You will still have ₹1,900 left.", "₹3,400 − ₹1,500 = ₹1,900"],
      ["\"Hey Yomo, what are my savings?\"", "You have ₹2,46,000 in total: ₹1,12,400 in savings and ₹1,33,600 in a liquid fund.", "₹1,12,400 + ₹1,33,600 = ₹2,46,000"],
      ["\"Hey Yomo, can I save for a ₹60,000 laptop?\"", "Yes, in 4 months. Put aside ₹15,000 a month. You have ₹21,300 free after bills.", "₹60,000 ÷ 4 = ₹15,000 a month"],
    ],
    hi: [
      ["\"हे योमो, क्या मैं इस वीकेंड बाहर खाना खा सकता हूँ?\"", "हाँ। करीब ₹1,500 का डिनर आपके ₹3,400 के वीकेंड बजट में आ जाएगा। फिर भी ₹1,900 बचेंगे।", "₹3,400 − ₹1,500 = ₹1,900"],
      ["\"हे योमो, मेरी सेविंग्स कितनी हैं?\"", "आपके पास कुल ₹2,46,000 हैं: ₹1,12,400 सेविंग्स में और ₹1,33,600 लिक्विड फंड में।", "₹1,12,400 + ₹1,33,600 = ₹2,46,000"],
      ["\"हे योमो, क्या मैं ₹60,000 के लैपटॉप के लिए बचत कर सकता हूँ?\"", "हाँ, 4 महीनों में। हर महीने ₹15,000 अलग रखिए। बिलों के बाद आपके पास ₹21,300 बचते हैं।", "₹60,000 ÷ 4 = ₹15,000 हर महीने"],
    ],
  };
  const langs = h("div", { class: "web-lang-group", role: "group", "aria-label": "Recording language" });
  const voiceButtons = ["en", "hi"].map(lang => pill(lang === "hi" ? "हिंदी" : "EN", () => { stop(); voiceLang = lang; paintVoice(); }, "web-lang"));
  langs.append(...voiceButtons);
  const voiceChoices = h("div", { class: "web-voice-choices", role: "group", "aria-label": "Sample question" });
  ["Eating out", "Savings", "Laptop"].forEach((label, index) => voiceChoices.append(pill(label, () => { stop(); voiceIndex = index; paintVoice(); }, "web-voice-choice")));
  voiceWave = h("div", { class: "web-voice-wave", "aria-hidden": "true" }, Array.from({ length: 19 }, () => x("i", "")));
  function paintVoice() {
    voiceButtons.forEach((b, i) => b.setAttribute("aria-pressed", String((i ? "hi" : "en") === voiceLang)));
    [...voiceChoices.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === voiceIndex)));
    voiceCard.lang = voiceLang;
    [voiceQuestion.textContent, voiceAnswer.textContent, voiceMath.textContent] = voiceCopy[voiceLang][voiceIndex];
  }
  const playClip = (part, token) => {
    if (token !== playbackToken) return;
    const clip = document.createElement("audio");
    clip.src = `/assets/audio/website-${voiceLang}-${part}${voiceIndex + 1}.mp3`;
    clip.preload = "auto";
    voiceCard.append(clip);
    audio = clip;
    clip.addEventListener("playing", () => {
      if (token !== playbackToken || clip !== audio) return;

      playButton.textContent = "Stop sound";
      playButton.setAttribute("aria-pressed", "true");
      voiceCard.classList.add("is-playing");
      voiceWave.classList.add("is-playing");
    });
    clip.addEventListener("pause", () => { if (clip === audio) { voiceCard.classList.remove("is-playing"); voiceWave.classList.remove("is-playing"); } });
    clip.addEventListener("ended", () => {
      if (token !== playbackToken || clip !== audio) return;
      voiceWave.classList.remove("is-playing");
      voiceCard.classList.remove("is-playing");
      clip.remove(); audio = null;
      if (part === "q") playClip("a", token);
      else stop();
    }, { once: true });
    clip.addEventListener("error", () => { if (token === playbackToken) stop(); }, { once: true });
    clip.play().catch(() => { if (token === playbackToken) stop(); });
  };
  playButton = pill("Play sample with sound", () => {
    if (audio) { stop(); return; }
    playButton.textContent = "Stop sound";
    playClip("q", ++playbackToken);
  }, "web-play");
  playButton.setAttribute("aria-pressed", "false");
  voiceCard.append(x("div", "web-voice-head", txt("span", "web-eyebrow", "RECORDED SAMPLE · NO MICROPHONE"), langs),
    voiceChoices, txt("span", "web-voice-label", "Question"), voiceQuestion, txt("span", "web-voice-label", "Sample answer"), voiceAnswer, voiceMath,
    txt("small", "web-disclaimer", "Illustrative recording, not your account. The spoken answer is not permission to spend or proof of affordability; recheck your own bills and records."), voiceWave, playButton);
  paintVoice();
  const voice = section("voice", "web-paper", x("div", "web-wrap web-split", x("div", "", heading("VOICE PREVIEW", "Three sample questions.", "In your language."), txt("p", "", "Select one of three supplied recordings in English or Hindi, then play it explicitly. This preview does not listen, record, transcribe or answer your own question.")), voiceCard));

  const nudges = section("nudges", "web-dark web-nudges", x("div", "web-wrap web-nudges-grid",
    x("div", "web-nudges-intro", heading("NUDGES · SAMPLE LEDGER", "Notice the repeated debits.", "Decide what to keep."),
      txt("p", "", "Yomo can surface repeated charges from records you provide. It cannot see app usage or cancel a subscription."),
      x("div", "web-nudges-total", txt("strong", "web-mono", "₹12,324"), txt("span", "", "a year in illustrative recurring charges — not money saved"))),
    x("div", "web-nudges-stack",
      x("article", "web-nudge", txt("span", "web-eyebrow", "SAMPLE · RECURRING CHARGES"), txt("h3", "", "Four monthly debits. Still using all of them?"),
        x("div", "web-nudge-rows", [["Disney+ Hotstar", "₹299"], ["Astrology app", "₹399"], ["Audible", "₹199"], ["Cloud storage", "₹130"], ["Total monthly debits", "₹1,027"]].map(([label, value]) => x("div", "", txt("span", "", label), txt("b", "web-mono", value))))),
      x("article", "web-nudge", txt("span", "web-eyebrow", "SAMPLE · RENEWAL"), txt("h3", "", "An astrology charge is coming up in this example."),
        txt("p", "", "₹399 each month × 12 = ₹4,788 in prospective annual charges if it continues. You decide whether to keep it; Yomo cannot cancel it.")),
      x("article", "web-nudge", txt("span", "web-eyebrow", "SAMPLE · LATE-ORDER PATTERN"), txt("h3", "", "11 food orders after 11 PM."),
        txt("p", "", "₹4,070 in total, ₹370 each. Three orders would be ₹1,110 — not ₹3,400 and not booked savings.")))));

  const features = section("features", "web-paper", x("div", "web-wrap", heading("BUILT FOR INDIAN MONEY", "Your spending and your questions.", "In one view."),
    x("div", "web-feature-grid",
      x("article", "web-feature-wide web-pacing", txt("span", "web-eyebrow", "PACING · ILLUSTRATIVE"), txt("h3", "", "Know what is left after bills."),
        txt("p", "", "Yomo's in-app safe-to-spend view explains the inputs and freshness of your own estimate."),
        x("div", "web-feature-visual", x("div", "", txt("span", "", "Sample weekend pool"), txt("b", "web-mono", "₹4,820")),
          x("div", "", txt("span", "", "Electricity bill set aside"), txt("b", "web-mono", "−₹1,420")), x("div", "", txt("span", "", "Illustrative remainder · not spend permission"), txt("b", "web-mono", "₹3,400")))),
      x("article", "web-feature-wide web-category", txt("span", "web-eyebrow", "CATEGORIES · SAMPLE RECORD"), txt("h3", "", "Review a category, correct it if needed."),
        txt("p", "", "Supported imported records can be reviewed and corrected in the app."),
        x("div", "web-feature-visual", x("div", "", txt("span", "web-mono", "UPI/DR/…/THIRDWAVE"), txt("b", "", "Third Wave Coffee")),
          x("div", "", txt("span", "", "Sample category"), txt("b", "", "Dining")))),
      x("article", "web-feature-wide web-holdings", txt("span", "web-eyebrow", "HOLDINGS · ILLUSTRATIVE · NOT YOUR ACCOUNT"), txt("h3", "", "Portfolio context."),
        txt("p", "", "See supported holdings alongside spending, subject to records you connect. These amounts are not your portfolio."),
        h("div", { class: "web-holdings-bar", role: "img", "aria-label": "Sample allocation: first holding 69 percent, second 31 percent" }, x("i", ""), x("i", "")),
        x("div", "web-feature-visual", x("div", "", txt("span", "", "Sample mutual fund A"), txt("b", "web-mono", "₹4,82,410")),
          x("div", "", txt("span", "", "Sample index fund B"), txt("b", "web-mono", "₹2,18,050")), x("div", "", txt("span", "", "Sample total"), txt("b", "web-mono", "₹7,00,460")))),
      x("article", "web-feature-wide", txt("span", "web-eyebrow", "TAX · PLANNED PRO CONCEPT"), txt("h3", "", "Tax comparison."),
        txt("p", "", "Old versus new regime is a concept preview, not a current calculation, filing result or advice."),
        x("div", "web-feature-visual", x("div", "", txt("span", "", "Illustrative old regime"), txt("b", "web-mono", "₹1,84,320")),
          x("div", "", txt("span", "", "Illustrative new regime"), txt("b", "web-mono", "₹1,42,408")), x("div", "", txt("span", "", "Sample difference · not savings"), txt("b", "web-mono", "₹41,912"))))),
    x("div", "web-feature-phone-row", x("div", "web-feature-phone", x("div", "web-feature-screen", txt("span", "web-eyebrow", "ILLUSTRATIVE PHONE · NO INPUT"),
      x("h3", "", "Let's talk about ", txt("em", "", "the weekend.")), txt("div", "web-feature-fake-input", "Ask me anything…"))),
      x("div", "", txt("span", "web-eyebrow", "READ-ONLY CONTEXT"), txt("h3", "", "Smart with numbers. Straight with you."),
        txt("p", "", "Explore the sample math here, then use your own connected records in the app."), inviteButton("Get started")))));
  const evidence = section("evidence", "web-paper", x("div", "web-wrap web-evidence-grid",
    x("article", "", txt("span", "web-eyebrow", "PACING · IN THE APP"), txt("h3", "", "A daily runway with its inputs."),
      txt("p", "", "Review your upcoming bills, essentials and remaining days before treating a daily estimate as available money."),
      x("div", "web-evidence-rule", txt("span", "", "Records & freshness"), txt("span", "", "− Bills & essentials"), txt("span", "", "÷ Days left")),
      txt("small", "", "Your app values depend on your connected records, not this sample page.")),
    x("article", "", txt("span", "web-eyebrow", "TAX · PLANNED PRO CONCEPT"), txt("h3", "", "Compare the regimes, show the difference."),
      x("div", "web-arithmetic", x("div", "", txt("span", "", "Sample old regime"), txt("b", "web-mono", "₹1,84,320")),
        x("div", "", txt("span", "", "Less: sample new regime"), txt("b", "web-mono", "−₹1,42,408")),
        x("div", "", txt("span", "", "Illustrative difference"), txt("b", "web-mono", "₹41,912"))),
      txt("small", "", "Not your tax return, recommendation or a live Pro feature.")),
    x("article", "web-evidence-roast", txt("span", "web-eyebrow", "Roast Mode · optional"), txt("h3", "", "Honest about habits. Still shows the math."),
      txt("p", "", "“Bastian ka plan ban gaya. Bijli ka bill bina invite ke aa gaya.”"),
      txt("strong", "web-mono", "₹4,820 − ₹1,420 = ₹3,400"), txt("small", "", "Sample ledger. Tone is optional; the arithmetic is the point."))));
  const how = section("how", "web-paper", x("div", "web-wrap", heading("HOW IT WORKS", "Three steps.", "No bank password."), x("div", "web-steps",
    x("article", "", txt("span", "web-mono web-step-no", "01"), txt("h3", "", "Choose a source"),
      txt("p", "", "Forward bank alerts or upload supported records; other available sources depend on your setup.")),
    x("article", "", txt("span", "web-mono web-step-no", "02"), txt("h3", "", "Review what was read"),
      txt("p", "", "Check dates, merchants and categories. Correct a record if it needs correction."),
      x("div", "web-scan", txt("span", "web-eyebrow", "SAMPLE TRANSACTION · NOT A LIVE SCAN"),
        x("div", "", x("div", "", txt("b", "", "Third Wave Coffee"), txt("small", "", "Illustrative UPI payment")),
          txt("b", "web-mono", "₹340"), txt("span", "web-scan-chip", "Dining")))),
    x("article", "", txt("span", "web-mono web-step-no", "03"), txt("h3", "", "Ask a question"),
      txt("p", "", "Yomo explains the answer from your records, with math and limitations shown.")))));
  const security = section("security", "web-dark", x("div", "web-wrap web-split", x("div", "", heading("YOUR DATA", "Read the records you choose.", "Not your bank password."),
    txt("p", "", "Yomo is a read-only companion. It does not move money, place orders or require bank credentials."), pill("Read the privacy policy", privacy, "web-outline")),
    x("div", "web-security-list", [
      ["Records you provide", "Read for your view"], ["Category corrections", "You control"], ["Sample figures on this page", "Never your ledger"],
      ["Bank credentials", "Not requested"], ["Payment permissions", "Not held"], ["Export and deletion", "In-app controls"],
    ].map(([label, status]) => x("div", "", txt("span", "", label), txt("span", "web-mono", status))))));
  const priceCards = x("div", "web-price-cards");
  const billingButtons = [pill("Monthly", () => { billing = "monthly"; paintPrices(); }, "web-billing"), pill("Yearly", () => { billing = "yearly"; paintPrices(); }, "web-billing")];
  function paintPrices() {
    billingButtons.forEach((b, i) => b.setAttribute("aria-pressed", String((i ? "yearly" : "monthly") === billing)));
    priceCards.querySelectorAll("[data-plan]").forEach(el => { const plan = el.dataset.plan; el.textContent = `${fmt(prices[billing][plan])} ${prices[billing].suffix}`; });
  }
  priceCards.append(x("article", "", txt("span", "web-eyebrow", "PRIVATE BETA"), txt("h3", "", "Free"), txt("strong", "web-price web-mono", "₹0"), txt("p", "", "Start with the available free experience."), pill("Get started", start, "web-ink")),
    ...["plus", "pro"].map(plan => x("article", plan === "plus" ? "web-featured-plan" : "", txt("span", "web-eyebrow", "PLANNED · COMING SOON"), txt("h3", "", plan === "plus" ? "Plus" : "Pro"), h("strong", { class: "web-price web-mono", dataset: { plan } }), txt("p", "", plan === "plus" ? "An expanded everyday picture, if released." : "Tax and planning concepts, if released."), txt("span", "web-unavailable", "No checkout available"))));
  const pricing = section("pricing", "web-paper", x("div", "web-wrap", x("div", "web-price-head", heading("PRICING", "Start free.", "Paid plans are planned."), x("div", "web-billing-group", billingButtons)), priceCards,
    txt("p", "web-disclaimer", "Plus and Pro prices are planned, not a charge or an entitlement. Availability and scope may change.")));
  paintPrices();
  const faqList = x("div", "web-faq-list", FAQ.map(([q, a], i) => {
    const id = `web-faq-${i}`;
    return x("div", "web-faq-row", h("button", { type: "button", "aria-expanded": i === 0 ? "true" : "false", "aria-controls": id, onclick: e => {
      const open = e.currentTarget.getAttribute("aria-expanded") !== "true";
      for (const row of faqList.children) { row.querySelector("button").setAttribute("aria-expanded", "false"); row.querySelector("p").hidden = true; }
      e.currentTarget.setAttribute("aria-expanded", String(open)); e.currentTarget.nextElementSibling.hidden = !open;
    } }, q, txt("span", "", "+")), h("p", { id, hidden: i !== 0 }, a));
  }));
  const faq = section("faq", "web-paper", x("div", "web-wrap web-faq-grid", heading("FAQ", "The questions worth asking.", "Answered plainly."), faqList));
  const final = section("invite", "web-dark web-final", x("div", "web-wrap", heading("", "Give your money", "some room."), txt("p", "", "Begin in the actual Yomo app. No email form on this page and no invitation is sent from this preview."),
    x("div", "web-actions", pill("Get started", start, "web-light"), replay ? null : pill("I have an invite link", invite, "web-outline"))));
  const langButton = pill(isHi() ? "English" : "हिंदी / Hinglish", () => { stop(); language(); }, "web-footer-link");
  langButton.id = "landing-lang";
  const footer = x("footer", "web-footer web-paper", x("div", "web-wrap", txt("strong", "", "Yomo Finance"), txt("p", "", "Read-only money context for India. Illustrations here are not your account and are not financial advice."),
    x("div", "web-footer-links", pageLink("Pricing", "pricing.html"), pageLink("Security", "security.html"), pageLink("About", "about.html"), pageLink("Contact", "mailto:hello@prasthana.in"), pill("Privacy", privacy, "web-footer-link"), langButton)));

  const scroll = x("div", "web-scroll", scene, sources, section("intro", "web-paper web-intro", x("div", "web-wrap", txt("span", "web-eyebrow", "SEE IT WORK"), x("h2", "web-words", ["Money", "makes", "sense", "when", "the", "answer", "shows", "its", "working."].map(word => txt("span", "", `${word} `))), txt("p", "", "Explore examples, then use your own records in the app."))), ask, know, voice, nudges, features, evidence, how, security, pricing, faq, final, footer);
  const root = h("div", { id: "landing", class: "web-landing", dataset: { lang: isHi() ? "hi" : "en" } }, header, mobileMenu, scroll);
  translateSurface(root);
  return { root, scroll, dispose: () => { stop(); motionQuery.removeEventListener("change", stop); } };
}
