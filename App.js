import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import Button from './src/components/Button';
import Dialog from './src/components/Dialog';
import TicketForm from './src/components/TicketForm';
import TicketItem from './src/components/TicketItem';
import { loadTickets, saveTickets } from './src/storage';
import { colors } from './src/theme';
import { STATUSES, createTicket, deleteTicket, demoTickets, nextStatus, rateTicket, updateTicket, visibleTickets } from './src/tickets';

const FILTERS = ['all', ...STATUSES];

export default function App() {
  const [tickets, setTickets] = useState(null); // null tant que le stockage n'est pas lu
  const [saveFailed, setSaveFailed] = useState(false);
  const [status, setStatus] = useState('all');
  const [query, setQuery] = useState('');
  const [form, setForm] = useState(null); // { ticket } en modification, {} en création
  const [confirm, setConfirm] = useState(null); // { title, message, label, action }

  useEffect(() => {
    loadTickets().then((saved) => setTickets(saved ?? demoTickets()));
  }, []);

  useEffect(() => {
    if (tickets) saveTickets(tickets).then((ok) => setSaveFailed(!ok));
  }, [tickets]);

  if (!tickets) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={colors.primary} accessibilityLabel="Loading tickets" />
      </View>
    );
  }

  const shown = visibleTickets(tickets, { status, query });

  const submit = (data) => {
    setTickets(form.ticket ? updateTicket(tickets, form.ticket.id, data) : createTicket(tickets, data));
    setForm(null);
  };

  const askDelete = (ticket) =>
    setConfirm({
      title: 'Delete this ticket?',
      message: `"${ticket.title}" will be removed for good.`,
      label: 'Delete ticket',
      action: () => setTickets(deleteTicket(tickets, ticket.id)),
    });

  const askReset = () =>
    setConfirm({
      title: 'Reset the demo?',
      message: 'Your tickets will be replaced by the three example tickets.',
      label: 'Reset demo',
      action: () => {
        setTickets(demoTickets());
        setStatus('all');
        setQuery('');
      },
    });

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar style="dark" />
        <View style={styles.page}>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.heading}>Support tickets</Text>
            <Button label="New ticket" onPress={() => setForm({})} />
          </View>

          <TextInput
            accessibilityLabel="Search tickets"
            style={styles.search}
            placeholder="Search by title, description or agent"
            placeholderTextColor={colors.muted}
            value={query}
            onChangeText={setQuery}
          />

          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters} contentContainerStyle={styles.filterRow}>
            {FILTERS.map((name) => {
              const selected = name === status;
              const count = visibleTickets(tickets, { status: name }).length;
              return (
                <Pressable
                  key={name}
                  accessibilityRole="button"
                  aria-pressed={selected}
                  onPress={() => setStatus(name)}
                  style={[styles.filter, selected && styles.filterSelected]}
                >
                  <Text style={[styles.filterText, selected && styles.filterTextSelected]}>
                    {name === 'all' ? 'All' : name} ({count})
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {saveFailed && (
            <Text accessibilityRole="alert" style={styles.warning}>
              This device refused to save. Your changes will be lost when you close the app.
            </Text>
          )}

          <FlatList
            data={shown}
            keyExtractor={(ticket) => ticket.id}
            renderItem={({ item }) => (
              <TicketItem
                ticket={item}
                onNext={() => setTickets(updateTicket(tickets, item.id, { status: nextStatus(item.status) }))}
                onEdit={() => setForm({ ticket: item })}
                onDelete={() => askDelete(item)}
                onRate={(rating) => setTickets(rateTicket(tickets, item.id, rating))}
              />
            )}
            ListEmptyComponent={
              <View style={styles.empty}>
                <Text style={styles.emptyTitle}>{tickets.length ? 'No ticket matches' : 'No tickets yet'}</Text>
                <Text style={styles.emptyText}>
                  {tickets.length ? 'Change the search or choose another status.' : 'Create one, or reset the demo to get the examples back.'}
                </Text>
              </View>
            }
            ListFooterComponent={
              <View style={styles.footer}>
                <Text style={styles.footerText}>Demo app: tickets stay on this device only.</Text>
                <Button small kind="plain" label="Reset demo" onPress={askReset} />
              </View>
            }
            keyboardShouldPersistTaps="handled"
          />
        </View>

        {form && <TicketForm ticket={form.ticket} onClose={() => setForm(null)} onSubmit={submit} />}

        {confirm && (
          <Dialog
            visible
            title={confirm.title}
            onClose={() => setConfirm(null)}
            footer={
              <>
                <Button label="Cancel" kind="plain" onPress={() => setConfirm(null)} />
                <Button
                  label={confirm.label}
                  kind="danger"
                  onPress={() => {
                    confirm.action();
                    setConfirm(null);
                  }}
                />
              </>
            }
          >
            <Text style={styles.confirmText}>{confirm.message}</Text>
          </Dialog>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  safe: { flex: 1, backgroundColor: colors.background },
  page: { flex: 1, width: '100%', maxWidth: 760, alignSelf: 'center', paddingHorizontal: 16, paddingTop: 16 },
  header: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  heading: { fontSize: 28, fontWeight: '800', color: colors.text },
  search: { marginTop: 14, minHeight: 46, paddingHorizontal: 14, fontSize: 16, color: colors.text, backgroundColor: colors.card, borderWidth: 1, borderColor: '#8b93b0', borderRadius: 10 },
  filters: { flexGrow: 0, flexShrink: 0, marginVertical: 12 },
  filterRow: { gap: 8, paddingRight: 16 },
  filter: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 10, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
  filterSelected: { backgroundColor: colors.text, borderColor: colors.text },
  filterText: { fontSize: 15, fontWeight: '600', color: colors.text },
  filterTextSelected: { color: '#ffffff' },
  warning: { marginBottom: 12, padding: 12, borderRadius: 10, backgroundColor: colors.dangerSoft, color: colors.danger, fontSize: 15 },
  empty: { alignItems: 'center', paddingVertical: 48, paddingHorizontal: 16 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: colors.text },
  emptyText: { marginTop: 6, fontSize: 16, color: colors.muted, textAlign: 'center' },
  footer: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 8, paddingBottom: 32 },
  footerText: { flexShrink: 1, fontSize: 14, color: colors.muted },
  confirmText: { fontSize: 16, lineHeight: 23, color: colors.text },
});
