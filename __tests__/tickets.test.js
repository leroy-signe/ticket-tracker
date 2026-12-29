import { createTicket, deleteTicket, demoTickets, nextStatus, pickAgent, rateTicket, updateTicket, visibleTickets } from '../src/tickets';

const tickets = demoTickets(1_000_000_000);

test('creates a ticket at the top of the list with trimmed text', () => {
  const [first, ...rest] = createTicket(tickets, { title: '  Printer  ' });
  expect(first).toMatchObject({ title: 'Printer', status: 'Created', priority: 'normal', assignee: null, rating: 0 });
  expect(rest).toEqual(tickets);
});

test('auto assign picks the agent with the fewest open tickets', () => {
  // Awa a un ticket ouvert, celui de Lina est terminé
  expect(pickAgent(tickets)).toBe('Lina');
  expect(createTicket(tickets, { title: 'A', autoAssign: true })[0].assignee).toBe('Lina');
});

test('editing keeps the current agent and removes it when auto assign is off', () => {
  expect(updateTicket(tickets, 'demo-1', { title: 'New title' })[0]).toMatchObject({ title: 'New title', assignee: 'Awa' });
  expect(updateTicket(tickets, 'demo-1', { autoAssign: false })[0].assignee).toBeNull();
});

test('status moves forward, then reopens', () => {
  expect(nextStatus('Created')).toBe('Under Assistance');
  expect(nextStatus('Under Assistance')).toBe('Completed');
  expect(nextStatus('Completed')).toBe('Created');
});

test('only completed tickets can be rated, and reopening clears the rating', () => {
  expect(rateTicket(tickets, 'demo-1', 5)[0].rating).toBe(0);
  expect(rateTicket(tickets, 'demo-3', 5)[2].rating).toBe(5);
  expect(updateTicket(tickets, 'demo-3', { status: 'Created' })[2].rating).toBe(0);
});

test('filters by status and search, newest first', () => {
  expect(visibleTickets(tickets).map((t) => t.id)).toEqual(['demo-1', 'demo-2', 'demo-3']);
  expect(visibleTickets(tickets, { status: 'Completed' }).map((t) => t.id)).toEqual(['demo-3']);
  expect(visibleTickets(tickets, { query: 'CHECKOUT' }).map((t) => t.id)).toEqual(['demo-2']);
});

test('deletes only the chosen ticket', () => {
  expect(deleteTicket(tickets, 'demo-2').map((t) => t.id)).toEqual(['demo-1', 'demo-3']);
});
