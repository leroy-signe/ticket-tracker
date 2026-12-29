import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../theme';

const kinds = {
  primary: { bg: colors.primary, text: '#ffffff' },
  soft: { bg: colors.primarySoft, text: '#123f8f' },
  plain: { bg: '#ffffff', text: colors.text, border: colors.border },
  danger: { bg: colors.danger, text: '#ffffff' },
  dangerSoft: { bg: colors.dangerSoft, text: colors.danger },
};

export default function Button({ label, onPress, kind = 'primary', small = false, accessibilityLabel }) {
  const k = kinds[kind];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        small && styles.small,
        { backgroundColor: k.bg, borderColor: k.border ?? k.bg, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <Text style={[styles.text, small && styles.smallText, { color: k.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 44, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 18, borderRadius: 10, borderWidth: 1 },
  small: { minHeight: 38, paddingHorizontal: 13 },
  text: { fontSize: 16, fontWeight: '600' },
  smallText: { fontSize: 14 },
});
