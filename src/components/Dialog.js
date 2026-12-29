import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function Dialog({ visible, title, onClose, children, footer }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessibilityLabel="Close dialog" />
        <View style={styles.box}>
          <Text accessibilityRole="header" style={styles.title}>{title}</Text>
          <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">{children}</ScrollView>
          <View style={styles.footer}>{footer}</View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(13,17,48,0.5)', justifyContent: 'center', alignItems: 'center', padding: 16 },
  box: { width: '100%', maxWidth: 520, maxHeight: '92%', backgroundColor: colors.card, borderRadius: 16, padding: 20 },
  title: { fontSize: 22, fontWeight: '700', color: colors.text, marginBottom: 12 },
  body: { flexGrow: 0, flexShrink: 1 },
  footer: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 20 },
});
