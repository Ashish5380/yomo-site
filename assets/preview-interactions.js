const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const rupees = amount => '₹' + new Intl.NumberFormat('en-IN').format(amount);
const liveStatus = (id, text) => { document.getElementById(id).textContent = text; };

const coverCopy = document.querySelector('.ix-cover-copy');
const introSignals = [...document.querySelectorAll('.ix-signal')];
let introAnimations = [];
function playIntro() {
  introAnimations.forEach(animation => animation.cancel());
  introAnimations = [];
  if (reduceMotion.matches || !coverCopy.animate) return;

  introAnimations.push(coverCopy.animate([
    { opacity: .67, transform: 'translateY(14px)' },
    { opacity: 1, transform: 'none' }
  ], { duration: 660, easing: 'cubic-bezier(.22, 1, .36, 1)' }));

  introSignals.filter(signal => signal.getClientRects().length).forEach((signal, index) => {
    const styles = getComputedStyle(signal);
    const x = Number.parseFloat(styles.getPropertyValue('--drift-x'));
    const y = Number.parseFloat(styles.getPropertyValue('--drift-y'));
    const rotation = Number.parseFloat(styles.getPropertyValue('--drift-turn'));
    introAnimations.push(signal.animate([
      { opacity: 0, transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(.9)` },
      { opacity: 1, transform: `translate(${x * .12}px, ${y * -.22}px) rotate(${rotation * .25}deg)`, offset: .64 },
      { opacity: 1, transform: 'none' }
    ], {
      duration: 1780,
      delay: 105 + index * 135,
      easing: 'cubic-bezier(.22, .68, .24, 1)',
      fill: 'backwards'
    }));
  });
}
const replayIntro = document.getElementById('replay-intro');
replayIntro.hidden = reduceMotion.matches || !coverCopy.animate;
replayIntro.addEventListener('click', playIntro);
requestAnimationFrame(playIntro);

const theme = document.querySelector('[data-theme-toggle]');
const themeKey = 'yomo-theme';
function savedTheme() {
  try { return localStorage.getItem(themeKey); } catch (_) { return null; }
}
function syncTheme() {
  const dark = root.classList.contains('dark');
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  theme.setAttribute('aria-label', label);
  theme.setAttribute('title', label);
  theme.setAttribute('aria-pressed', String(dark));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#151a14' : '#fafaf3');
}
theme.addEventListener('click', () => {
  root.classList.toggle('dark');
  try { localStorage.setItem(themeKey, root.classList.contains('dark') ? 'dark' : 'light'); } catch (_) { /* private mode */ }
  syncTheme();
});
window.addEventListener('storage', event => {
  if (event.key === themeKey) { root.classList.toggle('dark', savedTheme() === 'dark'); syncTheme(); }
});
syncTheme();

const menu = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-menu');
function toggleMenu(open) {
  mobileNav.classList.toggle('hidden', !open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});

const choices = [...document.querySelectorAll('[data-scenario-switch] button')];
const panels = [...document.querySelectorAll('[data-scenario-panel]')];
const calculation = document.getElementById('weekend-calculation');
function selectScenario(index, animate = true) {
  panels.forEach((panel, position) => {
    panel.hidden = position !== index;
    panel.toggleAttribute('data-swap', animate && position === index);
    choices[position].setAttribute('aria-pressed', String(position === index));
  });
  calculation.hidden = index !== 0;
  if (index !== 0) finishCalculation();
}
choices.forEach((choice, index) => choice.addEventListener('click', () => selectScenario(index)));
document.querySelector('[data-open-roast]').addEventListener('click', () => selectScenario(3));

const roastReply = document.getElementById('roast-reply');
const roastQuote = document.getElementById('roast-quote');
const roastFact = document.getElementById('roast-fact');
const roastSamples = [
  { quote: roastQuote.textContent, fact: roastFact.textContent },
  {
    quote: '₹340 ki coffee thi ya barista ne tumhari problems bhi suni?',
    fact: 'Third Wave Coffee ka ₹340 payment Dining mein add hua.'
  },
  {
    quote: 'Tum Netflix pe series binge karte ho. Netflix tumhari salary pe.',
    fact: 'Netflix India ka ₹799 ka payment kal due hai.'
  }
];
let roastIndex = 0;
document.getElementById('roast-next').addEventListener('click', () => {
  roastIndex = (roastIndex + 1) % roastSamples.length;
  const sample = roastSamples[roastIndex];
  roastQuote.textContent = sample.quote;
  roastFact.textContent = sample.fact;
  if (!reduceMotion.matches) {
    roastReply.animate([{ opacity: .72, transform: 'translateY(5px)' }, { opacity: 1, transform: 'none' }], {duration: 230, easing: 'ease-out'});
  }
});

const replay = document.getElementById('replay-demo');
const beats = [...calculation.querySelectorAll('[data-beat]')];
const result = beats[2].querySelector('b');
const sticker = document.querySelector('.ix-sticker');
let calculationTimers = [];
let counterFrame = 0;
let calculationPlayed = false;
function highlight(items, index) {
  items.forEach((item, position) => {
    item.toggleAttribute('data-current', position === index);
    item.toggleAttribute('data-done', position < index);
  });
}
function finishCalculation() {
  calculationTimers.forEach(clearTimeout);
  calculationTimers = [];
  cancelAnimationFrame(counterFrame);
  calculation.removeAttribute('data-playing');
  result.textContent = '₹3,400';
  if (calculationPlayed) {
    highlight(beats, 2);
    replay.textContent = 'Replay calculation';
  }
}
function animateBalance() {
  const start = performance.now();
  const step = now => {
    const progress = Math.min((now - start) / 660, 1);
    const eased = 1 - (1 - progress) ** 3;
    result.textContent = rupees(Math.round(4820 - eased * 1420));
    if (progress < 1) counterFrame = requestAnimationFrame(step);
  };
  counterFrame = requestAnimationFrame(step);
}
function playCalculation() {
  if (calculation.hidden) return;
  finishCalculation();
  calculationPlayed = true;
  replay.textContent = 'Replay calculation';
  if (reduceMotion.matches) {
    highlight(beats, 2);
    liveStatus('calc-status', '₹4,820 minus ₹1,420 leaves ₹3,400 for the weekend.');
    return;
  }
  calculation.dataset.playing = 'true';
  highlight(beats, 0);
  calculationTimers.push(setTimeout(() => highlight(beats, 1), 700));
  calculationTimers.push(setTimeout(() => {
    highlight(beats, 2);
    animateBalance();
    sticker.animate(
      [{ transform: 'rotate(8deg)' }, { transform: 'translateY(-9px) rotate(1deg)' }, { transform: 'rotate(8deg)' }],
      { duration: 460, easing: 'ease-out' }
    );
  }, 1450));
  calculationTimers.push(setTimeout(() => {
    finishCalculation();
    liveStatus('calc-status', '₹4,820 minus ₹1,420 leaves ₹3,400 for the weekend.');
  }, 2420));
}
replay.addEventListener('click', playCalculation);
selectScenario(0, false);
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    heroObserver.disconnect();
    if (!calculationPlayed) playCalculation();
  }, { threshold: .7 });
  heroObserver.observe(calculation);
}

const walk = document.getElementById('walk-play');
const walkLane = document.querySelector('.ix-process-lane');
const walkLanes = [...document.querySelectorAll('[data-walk-state]')];
const walkCards = [...document.querySelectorAll('[data-walk-step]')];
let walkTimers = [];
let walkPlayed = false;
function showWalkStep(index) {
  walkLane.dataset.activeStage = String(index);
  highlight(walkLanes, index);
  highlight(walkCards, index);
}
function clearWalkTimers() {
  walkTimers.forEach(clearTimeout);
  walkTimers = [];
  walkLane.removeAttribute('data-resetting');
}
function playWalkthrough(announce) {
  clearWalkTimers();
  walkPlayed = true;
  walk.textContent = 'Replay walkthrough';
  if (reduceMotion.matches) {
    showWalkStep(2);
    if (announce) liveStatus('walk-status', 'The sample alert becomes a dining entry. Yomo adds ₹340 to dining spend.');
  } else {
    walkLane.setAttribute('data-resetting', '');
    showWalkStep(0);
    walkTimers.push(setTimeout(() => walkLane.removeAttribute('data-resetting'), 100));
    walkTimers.push(setTimeout(() => showWalkStep(1), 740));
    walkTimers.push(setTimeout(() => showWalkStep(2), 1550));
    walkTimers.push(setTimeout(() => {
      clearWalkTimers();
      if (announce) liveStatus('walk-status', 'The sample alert becomes a dining entry. Yomo adds ₹340 to dining spend.');
    }, 2250));
  }
}
showWalkStep(0);
walk.addEventListener('click', () => playWalkthrough(true));
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const walkObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    walkObserver.disconnect();
    if (!walkPlayed) playWalkthrough(false);
  }, { threshold: .6 });
  walkObserver.observe(walkLane);
}
reduceMotion.addEventListener('change', event => {
  replayIntro.hidden = event.matches || !coverCopy.animate;
  if (!event.matches) return;
  introAnimations.forEach(animation => animation.cancel());
  introAnimations = [];
  if (calculationPlayed) finishCalculation();
  if (walkTimers.length) {
    clearWalkTimers();
    showWalkStep(2);
  }
});

const extraSpend = document.getElementById('extra-spend');
extraSpend.addEventListener('input', () => {
  const amount = extraSpend.valueAsNumber;
  document.getElementById('extra-amount').value = rupees(amount);
  document.getElementById('extra-result').value = rupees(14250 - amount);
});

const changeCategory = document.getElementById('change-category');
const merchantPicker = document.getElementById('merchant-picker');
const merchantSelect = document.getElementById('merchant-category');
changeCategory.addEventListener('click', () => {
  merchantPicker.hidden = !merchantPicker.hidden;
  changeCategory.setAttribute('aria-expanded', String(!merchantPicker.hidden));
  if (!merchantPicker.hidden) merchantSelect.focus();
});
merchantSelect.addEventListener('change', () => {
  liveStatus('category-result', 'Selected category for this example: ' + merchantSelect.value + '.');
});

const pricing = document.getElementById('pricing');
const billingButtons = [...document.querySelectorAll('[data-billing]')].filter(element => element.tagName === 'BUTTON');
function setBilling(period) {
  pricing.dataset.billing = period;
  billingButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.billing === period));
  });
}
billingButtons.forEach(button => button.addEventListener('click', () => setBilling(button.dataset.billing)));
setBilling('monthly');

document.querySelectorAll('form[data-waitlist]').forEach(form => {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const email = form.querySelector('input[type="email"]').value.trim();
    const subject = encodeURIComponent(form.dataset.subject);
    const message = encodeURIComponent('Hi Yomo team,\n\nI would like to request an invite for ' + email + ' (plan: ' + form.dataset.plan + ').\n\nThank you.');
    const note = form.nextElementSibling;
    if (note?.matches('[data-sent]')) {
      note.classList.remove('hidden');
      note.setAttribute('role', 'status');
    }
    location.href = 'mailto:hello@prasthana.in?subject=' + subject + '&body=' + message;
  });
});
