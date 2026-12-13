// 14-day demo signup (demo.html) and email confirmation (demo-verify.html). Talks to the HMD ERP staging API
// (data-api on the form / box). Bot check: Cloudflare Turnstile (data-sitekey), a hidden field and the time the form was open.
const $ = (s, el = document) => el.querySelector(s);
const EMAIL = /^[a-z0-9_%+-]+(\.[a-z0-9_%+-]+)*@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;

async function post(api, path, body) {
  try {
    const res = await fetch(api + path, { method: 'POST', mode: 'cors', credentials: 'omit', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  } catch { return { ok: false, status: 0, data: { error: 'We could not reach the server. Check your connection and try again.' } }; }
}

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true; s.onload = () => ok(window.turnstile); s.onerror = no;
    document.head.append(s);
  });
}

function signupForm(form) {
  const api = form.dataset.api.replace(/\/$/, ''), started = Date.now(), errBox = $('.form-error', form), btn = $('button[type=submit]', form);
  let token = '', widget = null;
  const plan = new URLSearchParams(location.search).get('plan');
  if (plan) { const r = form.querySelector(`input[name=planId][value="${CSS.escape(plan)}"]`); if (r) r.checked = true; }

  if (form.dataset.sitekey) loadTurnstile().then(ts => {
    widget = ts.render($('.ts-box', form), { sitekey: form.dataset.sitekey, action: 'demo-signup',
      callback: t => { token = t; }, 'expired-callback': () => { token = ''; }, 'error-callback': () => { token = ''; } });
  }).catch(() => { errBox.textContent = 'The security check could not load. Please allow challenges.cloudflare.com or try another browser.'; errBox.hidden = false; });

  const showErrors = (errors = {}) => {
    form.querySelectorAll('.field').forEach(f => f.classList.remove('has-error'));
    form.querySelectorAll('[data-err]').forEach(n => { n.textContent = ''; });
    for (const [k, msg] of Object.entries(errors)) {
      const n = form.querySelector(`[data-err="${k}"]`); if (!n) continue;
      n.textContent = msg; n.closest('.field')?.classList.add('has-error');
    }
    const first = form.querySelector('.has-error input'); if (first) first.focus();
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    errBox.hidden = true;
    const v = Object.fromEntries(new FormData(form));
    const errors = {};
    if (!v.name || v.name.trim().length < 2) errors.name = 'Enter your full name.';
    if (!v.company || v.company.trim().length < 2) errors.company = 'Enter your company name.';
    if (!EMAIL.test((v.email || '').trim())) errors.email = 'Enter a valid email address, like name@company.com.';
    if (!v.terms) errors.terms = 'Please accept the terms to start the demo.';
    showErrors(errors);
    if (Object.keys(errors).length) return;
    if (form.dataset.sitekey && !token) { errBox.textContent = 'Please complete the security check above the button.'; errBox.hidden = false; return; }
    btn.disabled = true;
    const r = await post(api, '/api/signup/demo', { ...v, terms: !!v.terms, elapsedMs: Date.now() - started, turnstileToken: token });
    btn.disabled = false;
    if (widget !== null && window.turnstile) { window.turnstile.reset(widget); token = ''; } // a token works once
    if (!r.ok) {
      showErrors(r.data.errors);
      errBox.textContent = r.data.error || 'Something went wrong. Please try again.'; errBox.hidden = false; return;
    }
    const done = $('.demo-done');
    $('[data-done-email]', done).textContent = (v.email || '').trim();
    form.hidden = true; done.hidden = false; done.focus();
  });
}

async function verifyBox(box) {
  const api = box.dataset.api.replace(/\/$/, ''), token = new URLSearchParams(location.search).get('token') || '';
  history.replaceState(null, '', location.pathname); // the token never stays in the address bar or history
  const show = (cls, title, text) => { box.className = `verify-box ${cls}`; $('h2', box).textContent = title; $('[data-msg]', box).textContent = text; };
  if (!token) return show('is-error', 'This link is not complete', 'Open the link from the email again, or sign up again.');
  const r = await post(api, '/api/signup/verify', { token });
  if (r.ok) { show('is-ok', 'Email confirmed', r.data.message); $('[data-next]', box).hidden = false; }
  else show('is-error', 'We could not confirm this link', r.data.error || 'Please try again later.');
}

const form = $('form[data-demo-signup]'); if (form) signupForm(form);
const box = $('[data-demo-verify]'); if (box) verifyBox(box);
