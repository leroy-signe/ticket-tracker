import { StyleSheet, Text, View } from 'react-native';
import { nextStatusLabel } from '../tickets';
import { colors, priorityColors, statusColors } from '../theme';
import Button from './Button';
import StarRating from './StarRating';

const formatDate = (time) =>
  new Date(time).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export default function TicketItem({ ticket, onNext, onEdit, onDelete, onRate }) {
  const status = statusColors[ticket.status];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{ticket.title}</Text>
        <View style={[styles.badge, { backgroundColor: status.bg }]}>
          <Text style={[styles.badgeText, { color: status.text }]}>{ticket.status}</Text>
        </View>
      </View>

      {ticket.description ? <Text style={styles.description}>{ticket.description}</Text> : null}

      <View style={styles.meta}>
        <Text style={[styles.metaText, styles.strong, { color: priorityColors[ticket.priority] }]}>
          {ticket.priority[0].toUpperCase() + ticket.priority.slice(1)} priority
        </Text>
        <Text style={styles.metaText}>{ticket.assignee ? `Assigned to ${ticket.assignee}` : 'Not assigned'}</Text>
        <Text style={styles.metaText}>{formatDate(ticket.createdAt)}</Text>
      </View>

      {ticket.status === 'Completed' && (
        <View style={styles.rating}>
          <Text style={styles.metaText}>{ticket.rating ? 'Rating' : 'Rate the support'}</Text>
          <StarRating rating={ticket.rating} onRate={onRate} />
        </View>
      )}

      <View style={styles.actions}>
        <Button small kind="soft" label={nextStatusLabel(ticket.status)} accessibilityLabel={`${nextStatusLabel(ticket.status)} ${ticket.title}`} onPress={onNext} />
        <Button small kind="plain" label="Edit" accessibilityLabel={`Edit ${ticket.title}`} onPress={onEdit} />
        <Button small kind="dangerSoft" label="Delete" accessibilityLabel={`Delete ${ticket.title}`} onPress={onDelete} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, padding: 16, borderRadius: 14, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  header: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 },
  title: { flexShrink: 1, fontSize: 18, fontWeight: '700', color: colors.text },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { fontSize: 13, fontWeight: '700' },
  description: { marginTop: 6, fontSize: 16, lineHeight: 23, color: '#30365c' },
  meta: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 16, rowGap: 2, marginTop: 10 },
  metaText: { fontSize: 14, color: colors.muted },
  strong: { fontWeight: '700' },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 6 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
});
