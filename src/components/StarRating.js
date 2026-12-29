import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function StarRating({ rating = 0, onRate }) {
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable
          key={n}
          accessibilityRole="radio"
          accessibilityLabel={`${n} out of 5`}
          aria-checked={n === rating}
          onPress={() => onRate(n)}
          style={styles.button}
        >
          <Text style={[styles.star, { color: n <= rating ? colors.star : '#9aa1bd' }]}>{n <= rating ? '★' : '☆'}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row' },
  button: { width: 36, height: 38, alignItems: 'center', justifyContent: 'center' },
  star: { fontSize: 24 },
});
