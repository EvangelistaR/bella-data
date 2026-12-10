// Ícones do design system (mail, lock, eye, user, phone, search, arrow, back, plus, more, check) e dados fictícios.
const ICONS = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="m15 6-6 6 6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
document.querySelectorAll('i[data-icon]').forEach((el) => {
  el.outerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${ICONS[el.dataset.icon]}</svg>`;
});

// Dados fictícios (AGENTS.md: nunca dados reais de pacientes).
const PROCEDURES = {
  limpeza: { name: 'Limpeza de pele', minutes: 60, pros: ['camila', 'juliana'] },
  botox: { name: 'Aplicação de toxina botulínica', minutes: 45, pros: ['juliana'] },
  drenagem: { name: 'Drenagem linfática', minutes: 50, pros: ['camila', 'ana'] }
};
const PROFESSIONALS = {
  camila: { name: 'Camila Nunes', initials: 'CN', tone: 'rose' },
  juliana: { name: 'Juliana Costa', initials: 'JC', tone: 'blue' },
  ana: { name: 'Ana Paula Melo', initials: 'AM', tone: 'amber' }
};
const store = {
  get: (k) => JSON.parse(sessionStorage.getItem('bella.' + k) || 'null'),
  set: (k, v) => sessionStorage.setItem('bella.' + k, JSON.stringify(v))
};

// Horários ocupados por outras pessoas (fictício) e grade-base do dia.
const BUSY = { camila: ['09:00', '10:00', '14:00'], juliana: ['08:30', '11:00'], ana: ['13:00', '15:00'] };
const SLOT_BASE = ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '13:00', '14:00', '14:30', '15:00', '16:00'];
const PATIENTS = { p1: 'Paciente A (fictício)', p2: 'Paciente B (fictício)', p3: 'Paciente C (fictício)' };
