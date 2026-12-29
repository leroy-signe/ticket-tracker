import { useState } from 'react';
import { StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { AGENTS, PRIORITIES, STATUSES } from '../tickets';
import { colors } from '../theme';
import Button from './Button';
import Choice from './Choice';
import Dialog from './Dialog';

const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
const asOptions = (values) => values.map((value) => ({ value, label: capitalize(value) }));

export default function TicketForm({ ticket, onClose, onSubmit }) {
  const [title, setTitle] = useState(ticket?.title ?? '');
  const [description, setDescription] = useState(ticket?.description ?? '');
  const [priority, setPriority] = useState(ticket?.priority ?? 'normal');
  const [status, setStatus] = useState(ticket?.status ?? 'Created');
  const [autoAssign, setAutoAssign] = useState(ticket?.autoAssign ?? false);
  const [error, setError] = useState('');

  const submit = () => {
    if (!title.trim()) {
      setError('Enter a title to save the ticket.');
      return;
    }
    onSubmit({ title, description, priority, status, autoAssign });
  };

  return (
    <Dialog
      visible
      title={ticket ? 'Edit ticket' : 'New ticket'}
      onClose={onClose}
      footer={
        <>
          <Button label="Cancel" kind="plain" onPress={onClose} />
          <Button label={ticket ? 'Save ticket' : 'Create ticket'} onPress={submit} />
        </>
      }
    >
      <Text style={styles.label}>Title</Text>
      <TextInput
        accessibilityLabel="Title"
        style={[styles.input, error && styles.inputError]}
        placeholder="Example: Cannot print an invoice"
        placeholderTextColor={colors.muted}
        value={title}
        maxLength={80}
        onChangeText={(text) => {
          setTitle(text);
          setError('');
        }}
        onSubmitEditing={submit}
      />
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}

      <Text style={styles.label}>Description</Text>
      <TextInput
        accessibilityLabel="Description"
        style={[styles.input, styles.multiline]}
        placeholder="What happens, and when?"
        placeholderTextColor={colors.muted}
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Priority</Text>
      <Choice label="Priority" options={asOptions(PRIORITIES)} value={priority} onChange={setPriority} />

      <Text style={styles.label}>Status</Text>
      <Choice label="Status" options={asOptions(STATUSES)} value={status} onChange={setStatus} />

      <View style={styles.switchRow}>
        <View style={styles.switchText}>
          <Text style={styles.switchLabel}>Assign automatically</Text>
          <Text style={styles.help}>Goes to whoever has the fewest open tickets: {AGENTS.join(', ')}.</Text>
        </View>
        <Switch
          accessibilityLabel="Assign automatically"
          value={autoAssign}
          onValueChange={setAutoAssign}
          trackColor={{ true: colors.primary, false: '#b5bcd3' }}
          thumbColor="#ffffff"
          activeThumbColor="#ffffff"
        />
      </View>
    </Dialog>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: 14, marginBottom: 6, fontSize: 15, fontWeight: '600', color: colors.text },
  input: { minHeight: 46, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, color: colors.text, borderWidth: 1, borderColor: '#8b93b0', borderRadius: 10, backgroundColor: '#fff' },
  inputError: { borderColor: colors.danger, borderWidth: 2 },
  multiline: { minHeight: 84, textAlignVertical: 'top' },
  error: { marginTop: 6, color: colors.danger, fontSize: 15 },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 18 },
  switchText: { flex: 1 },
  switchLabel: { fontSize: 15, fontWeight: '600', color: colors.text },
  help: { marginTop: 2, fontSize: 14, color: colors.muted },
});
