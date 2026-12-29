// Règles de gestion des tickets. Aucune dépendance à l'interface : facile à tester.

export const STATUSES = ['Created', 'Under Assistance', 'Completed'];
export const PRIORITIES = ['low', 'normal', 'high'];

// Équipe fictive utilisée par l'assignation automatique
export const AGENTS = ['Awa', 'Lina', 'Marc'];

export const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

// Choisit l'agent qui a le moins de tickets ouverts
export function pickAgent(tickets) {
  const load = (agent) =>
    tickets.filter((t) => t.assignee === agent && t.status !== 'Completed').length;
  return AGENTS.reduce((best, agent) => (load(agent) < load(best) ? agent : best));
}

function assign(tickets, id, autoAssign, current) {
  if (!autoAssign) return null;
  return current ?? pickAgent(tickets.filter((t) => t.id !== id));
}

export function createTicket(tickets, data) {
  const ticket = {
    id: uid(),
    title: data.title.trim(),
    description: (data.description ?? '').trim(),
    priority: data.priority ?? 'normal',
    status: data.status ?? 'Created',
    autoAssign: data.autoAssign ?? false,
    assignee: assign(tickets, null, data.autoAssign, null),
    rating: 0,
    createdAt: Date.now(),
  };
  return [ticket, ...tickets];
}

export function updateTicket(tickets, id, data) {
  return tickets.map((t) => {
    if (t.id !== id) return t;
    const next = { ...t, ...data };
    next.title = next.title.trim();
    next.description = next.description.trim();
    next.assignee = assign(tickets, id, next.autoAssign, t.assignee);
    if (next.status !== 'Completed') next.rating = 0; // une note ne vaut que pour un ticket terminé
    return next;
  });
}

export const deleteTicket = (tickets, id) => tickets.filter((t) => t.id !== id);

export const nextStatus = (status) => STATUSES[(STATUSES.indexOf(status) + 1) % STATUSES.length];

export const nextStatusLabel = (status) =>
  ({ Created: 'Start', 'Under Assistance': 'Complete', Completed: 'Reopen' })[status];

export function rateTicket(tickets, id, rating) {
  return tickets.map((t) => (t.id === id && t.status === 'Completed' ? { ...t, rating } : t));
}

export function visibleTickets(tickets, { status = 'all', query = '' } = {}) {
  const words = query.trim().toLowerCase();
  return tickets
    .filter((t) => status === 'all' || t.status === status)
    .filter((t) => `${t.title} ${t.description} ${t.assignee ?? ''}`.toLowerCase().includes(words))
    .sort((a, b) => b.createdAt - a.createdAt);
}

export function demoTickets(now = Date.now()) {
  const hour = 3600 * 1000;
  return [
    {
      id: 'demo-1',
      title: 'Cannot login',
      description: 'User reports login failure after password reset.',
      priority: 'high',
      status: 'Created',
      autoAssign: true,
      assignee: 'Awa',
      rating: 0,
      createdAt: now - hour,
    },
    {
      id: 'demo-2',
      title: 'Payment gateway error',
      description: 'Internal server error on checkout.',
      priority: 'normal',
      status: 'Under Assistance',
      autoAssign: false,
      assignee: null,
      rating: 0,
      createdAt: now - 5 * hour,
    },
    {
      id: 'demo-3',
      title: 'UI bug in mobile nav',
      description: 'Hamburger menu overlaps content on iOS small screens.',
      priority: 'low',
      status: 'Completed',
      autoAssign: true,
      assignee: 'Lina',
      rating: 4,
      createdAt: now - 26 * hour,
    },
  ];
}
