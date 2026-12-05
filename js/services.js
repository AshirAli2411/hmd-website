/* Services list — edit here; Home and Services pages both read it. */
(() => {
  const i = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  window.SERVICES = [
    { id: 'erp', title: 'Custom ERP systems', icon: i('<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>'),
      short: 'Purchases, sales, inventory, accounts and reports in one system built around your workflow.',
      items: ['Purchase, sales and returns', 'Inventory and multi-branch stock', 'Landed cost and margin', 'Role-based access and approvals', 'Custom reports and exports'] },
    { id: 'web', title: 'Web applications', icon: i('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'),
      short: 'Fast, secure portals, dashboards and internal tools that work on every screen.',
      items: ['Admin panels and dashboards', 'Customer and supplier portals', 'Booking and order systems', 'API integrations'] },
    { id: 'mobile', title: 'Mobile apps', icon: i('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
      short: 'Android and iOS apps for your field teams, sales reps and customers.',
      items: ['Cross-platform apps', 'Offline-first data capture', 'Sales and delivery apps', 'Push notifications'] },
    { id: 'pos', title: 'POS & retail', icon: i('<path d="M4 7h16l-1.5 10h-13z"/><path d="M8 7V5a4 4 0 0 1 8 0v2"/>'),
      short: 'Point-of-sale and billing that stays in sync with stock and accounts.',
      items: ['Quick billing and barcodes', 'Multi-counter and multi-branch', 'Daily sales and cash reports'] },
    { id: 'design', title: 'UI/UX & websites', icon: i('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>'),
      short: 'Clear interfaces and company websites that look sharp and convert visitors.',
      items: ['Wireframes and prototypes', 'Design systems', 'Company and product websites', 'Light and dark themes'] },
    { id: 'support', title: 'Support & growth', icon: i('<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="4"/>'),
      short: 'Hosting, data migration, training and new features after launch.',
      items: ['Data migration from Excel or old systems', 'Training for your team', 'Maintenance and monitoring', 'New modules as you grow'] },
  ];
})();
