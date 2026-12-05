/* ============================================================
   PORTFOLIO — add a new project by copying one object below.
   Fields:
     id        unique, short (used for the container plate)
     title     project name
     category  one of: 'ERP', 'Web', 'Mobile', 'Design'  (filters on Work page)
     summary   one or two sentences
     tags      short tech/feature words
     color     container colour on the card
     link      page for the case study (or '' for none)
     status    'live' | 'building' | 'soon'
     featured  true = full-width card at the top
     shot      optional screenshot image path (shown on the card)
   ============================================================ */
window.PROJECTS = [
  {
    id: 'HMDU 000001',
    title: 'HMD Container App',
    category: 'ERP',
    summary: 'Cloud ERP for importers and wholesalers: every container (load) from purchase to last sale, with landed cost, profit, branches, shipments and 19 reports.',
    tags: ['Cloud ERP', 'Landed cost', 'Multi-branch', 'Multi-currency', 'Reports', 'Barcode labels'],
    color: '#0047ab',
    link: 'hmd-container-app.html',
    status: 'live',
    featured: true,
    shot: 'assets/screens/dashboard.webp',
  },
  // Empty slots: replace these with your next projects.
  { id: 'HMDU 000002', title: 'Next project', category: 'Web', summary: '', tags: [], status: 'soon' },
  { id: 'HMDU 000003', title: 'Next project', category: 'Mobile', summary: '', tags: [], status: 'soon' },
  { id: 'HMDU 000004', title: 'Next project', category: 'Design', summary: '', tags: [], status: 'soon' },
];

window.projectCard = function (p) {
  const e = window.esc || (s => String(s ?? ''));
  if (p.status === 'soon') {
    return `<div class="box empty" data-cat="${e(p.category)}">
      <div class="box-door"><span class="box-plate">${e(p.id)}</span><span class="soon">Loading next</span></div>
      <div class="box-body"><h3>${e(p.title)}</h3><p>A new ${e(p.category.toLowerCase())} project will be shipped here soon.</p></div>
    </div>`;
  }
  const tag = p.link ? 'a' : 'div';
  const shot = p.shot ? `<div class="box-shot"><img src="${e(p.shot)}" alt="${e(p.title)} screenshot" loading="lazy" width="1920" height="1200"></div>` : '';
  return `<${tag} class="box${p.featured ? ' featured' : ''}" data-cat="${e(p.category)}"${p.link ? ` href="${e(p.link)}"` : ''}>
    <div class="box-door" style="--c:${e(p.color || '#2b2b29')}"><span class="box-plate">${e(p.id)}</span>${shot}</div>
    <div class="box-body">
      <small>${e(p.category)} · ${p.status === 'building' ? 'In development' : 'Live product'}</small>
      <h3>${e(p.title)}</h3>
      <p>${e(p.summary)}</p>
      <div class="tags">${(p.tags || []).map(t => `<span class="tag">${e(t)}</span>`).join('')}</div>
      ${p.link ? '<span class="box-more">View case study <span aria-hidden="true">→</span></span>' : ''}
    </div>
  </${tag}>`;
};
