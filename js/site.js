/* ============================================================
   HMD Technologies — site settings
   Change your contact details, socials and links HERE only.
   Every page reads from this file.
   ============================================================ */
window.SITE = {
  name: 'HMD Technologies',
  short: 'HMD',
  tagline: 'Business software, built to run real operations.',
  email: '',            // e.g. 'hello@yourdomain.com'
  phone: '',            // e.g. '+92 300 0000000'
  whatsapp: '',         // digits only with country code, e.g. '923000000000'
  address: 'Pakistan',  // city / office address
  hours: 'Mon – Sat, 10:00 – 19:00 (PKT)',
  demoUrl: '',          // live demo of the HMD Container App, e.g. 'https://app.yourdomain.com'
  formEndpoint: '',     // optional: Formspree / Web3Forms URL. Empty = form opens the visitor's email app
  socials: {            // leave '' to hide
    linkedin: '',
    github: 'https://github.com/AshirAli2411',
    facebook: '',
    instagram: '',
  },
};

(() => {
  const S = window.SITE;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  window.esc = esc;
  document.documentElement.classList.remove('no-js');

  const LOGO = `<svg viewBox="0 0 34 34" aria-hidden="true"><rect x="1" y="9" width="32" height="16" rx="2" fill="#0047ab"/><path d="M7 12v10M11 12v10M15 12v10M19 12v10M23 12v10M27 12v10" stroke="#fff" stroke-opacity=".75" stroke-width="1.6"/><rect x="1" y="5" width="32" height="4" fill="currentColor"/></svg>`;
  window.LOGO = LOGO;

  const NAV = [
    ['index.html', 'Home'],
    ['services.html', 'Services'],
    ['work.html', 'Work'],
    ['about.html', 'About'],
    ['contact.html', 'Contact'],
  ];
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const section = document.body.dataset.section || here;

  const head = document.getElementById('site-head');
  if (head) {
    head.className = 'site-head';
    head.innerHTML = `<div class="wrap">
      <a class="brand" href="index.html">${LOGO}<b>${esc(S.short)}</b><span>Technologies</span></a>
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(([h, l]) => `<a href="${h}"${h === section ? ' aria-current="page"' : ''}>${l}</a>`).join('')}
      </nav>
      <a class="btn primary head-cta" href="contact.html">Start a project</a>
      <button class="menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" stroke-width="2"/></svg>
      </button>
    </div>`;
    const btn = head.querySelector('#menu-btn'), nav = head.querySelector('#nav');
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  const contactLines = [
    S.email && `<li><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></li>`,
    S.phone && `<li><a href="tel:${esc(S.phone.replace(/\s/g, ''))}">${esc(S.phone)}</a></li>`,
    S.whatsapp && `<li><a href="https://wa.me/${esc(S.whatsapp)}">WhatsApp</a></li>`,
    S.address && `<li>${esc(S.address)}</li>`,
  ].filter(Boolean).join('');

  const SVC = [['services.html#erp', 'Custom ERP systems'], ['services.html#web', 'Web applications'], ['services.html#mobile', 'Mobile apps'],
    ['services.html#pos', 'POS & retail'], ['services.html#design', 'UI/UX & websites'], ['services.html#support', 'Support & growth']];
  const socialLinks = Object.entries(S.socials).filter(([, u]) => u)
    .map(([k, u]) => `<a href="${esc(u)}" rel="noopener">${({ linkedin: 'LinkedIn', github: 'GitHub', facebook: 'Facebook', instagram: 'Instagram' })[k] || esc(k)}</a>`).join('');
  const foot = document.getElementById('site-foot');
  if (foot) {
    foot.className = 'site-foot';
    const page = (document.body.dataset.section || '');
    foot.innerHTML = `
    <div class="foot-top"${page === 'contact.html' ? ' hidden' : ''}>
      <div class="wrap">
        <div><h2>${esc(foot.dataset.title || 'Ready to build something that runs your business?')}</h2><p>${esc(foot.dataset.text || 'Tell us how you work today. We reply within one working day with a plan and a clear price.')}</p></div>
        <div class="btns"><a class="btn white" href="${esc(foot.dataset.href || 'contact.html')}">${esc(foot.dataset.btn || 'Start a project')} <span class="arr">→</span></a>${foot.dataset.href ? '' : '<a class="btn" href="hmd-container-app.html">See our ERP</a>'}</div>
      </div>
    </div>
    <div class="foot-main"><div class="wrap">
      <div class="foot-grid">
        <div>
          <a class="brand" href="index.html">${LOGO}<b>${esc(S.short)}</b><span>Technologies</span></a>
          <p class="foot-about">${esc(S.tagline)} ERP, web and mobile software for businesses that trade, stock and sell.</p>
          <div class="socials">${socialLinks}</div>
        </div>
        <div><h4>Company</h4><ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
        <div><h4>Services</h4><ul>${SVC.map(([h, l]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul></div>
        <div><h4>Products</h4><ul>${(window.PROJECTS || []).filter(p => p.status !== 'soon').slice(0, 5).map(p => `<li><a href="${esc(p.link || 'work.html')}">${esc(p.title)}</a></li>`).join('')}<li><a href="work.html">All work</a></li></ul></div>
        <div><h4>Contact</h4><ul>${contactLines}${S.hours ? `<li>${esc(S.hours)}</li>` : ''}<li><a href="contact.html">Send a message →</a></li></ul></div>
      </div>
      <div class="foot-base"><span>© ${new Date().getFullYear()} ${esc(S.name)}. All rights reserved.</span><span><span class="dot"></span>Made in Pakistan · <a href="#top" id="to-top">Back to top ↑</a></span></div>
    </div></div>`;
    const tt = foot.querySelector('#to-top');
    if (tt) tt.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  // Reveal-on-scroll (one purposeful motion)
  const els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));
})();
