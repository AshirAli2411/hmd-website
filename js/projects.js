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
   ============================================================ */
window.PROJECTS = [
  {
    id: 'HMDU 000001',
    title: 'HMD Container App',
    category: 'ERP',
    summary: 'Container-wise import ERP: purchases, landed cost, stock, sales and margin for every container, across branches and currencies.',
    tags: ['ERP', 'Landed cost', 'Multi-branch', 'Multi-currency', 'Reports'],
    color: '#ffe600',
    link: 'hmd-container-app.html',
    status: 'live',
    featured: true,
    shot: 'app',
  },
  // Empty slots: replace these with your next projects.
  { id: 'HMDU 000002', title: 'Next project', category: 'Web', summary: '', tags: [], status: 'soon' },
  { id: 'HMDU 000003', title: 'Next project', category: 'Mobile', summary: '', tags: [], status: 'soon' },
  { id: 'HMDU 000004', title: 'Next project', category: 'Design', summary: '', tags: [], status: 'soon' },
];

/* Small HTML illustration of the HMD Container App dashboard (sample data). */
window.appMock = function (active = 'Containers') {
  const nav = ['Dashboard', 'Containers', 'Sales', 'Purchase', 'Stock', 'Reports', 'Settings'];
  const rows = [
    ['MSKU 418273', 'Shanghai', 'p-land', 'Landed', 72],
    ['TGHU 902114', 'Ningbo', 'p-rec', 'Received', 35],
    ['CMAU 551809', 'Jebel Ali', 'p-open', 'Open', 0],
    ['OOLU 337620', 'Valencia', 'p-close', 'Closed', 100],
    ['HLXU 774512', 'Shenzhen', 'p-land', 'Landed', 48],
    ['MSCU 209931', 'Qingdao', 'p-rec', 'Received', 12],
    ['CSNU 640218', 'Istanbul', 'p-land', 'Landed', 88],
    ['TCLU 118045', 'Karachi', 'p-open', 'Open', 0],
    ['EGHU 905377', 'Busan', 'p-close', 'Closed', 100],
  ];
  return `<div class="app" aria-hidden="true">
    <div class="app-side"><div class="app-logo"><i></i>Containers</div>
      ${nav.map(n => `<div class="app-nav${n === active ? ' on' : ''}">${n}</div>`).join('')}</div>
    <div class="app-main">
      <div class="app-title">Containers</div>
      <div class="app-kpis">
        <div class="app-kpi"><span>Open</span><b>6</b></div>
        <div class="app-kpi"><span>In transit</span><b>4</b></div>
        <div class="app-kpi"><span>Landed</span><b>18</b></div>
        <div class="app-kpi"><span>Sold %</span><b>64%</b></div>
      </div>
      <div class="app-tbl">
        <div class="app-row h"><span>Container</span><span>Origin</span><span>Status</span><span>Sold</span></div>
        ${rows.map(r => `<div class="app-row"><b>${r[0]}</b><span>${r[1]}</span><span class="pill ${r[2]}">${r[3]}</span><div class="bar"><i style="width:${r[4]}%"></i></div></div>`).join('')}
      </div>
    </div>
  </div>`;
};

window.projectCard = function (p) {
  const e = window.esc || (s => String(s ?? ''));
  if (p.status === 'soon') {
    return `<div class="box empty" data-cat="${e(p.category)}">
      <div class="box-door"><span class="box-plate">${e(p.id)}</span><span class="soon">Loading next</span></div>
      <div class="box-body"><h3>${e(p.title)}</h3><p>A new ${e(p.category.toLowerCase())} project will be shipped here soon.</p></div>
    </div>`;
  }
  const tag = p.link ? 'a' : 'div';
  const shot = p.shot === 'app' ? `<div class="box-shot">${window.appMock()}</div>` : '';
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
