import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius } from '../theme';

interface ChipProps {
  label: string;
  accessibilityLabel?: string;
  active?: boolean;
  onPress: () => void;
}

// Small toggle button used for filters and sorting
export default function Chip({ label, accessibilityLabel, active, onPress }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      aria-selected={active}
      onPress={onPress}
      style={[styles.chip, active && styles.active]}
    >
      <Text style={[styles.text, active && styles.textActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: radius.pill,
    backgroundColor: '#e8e8ed',
  },
  active: { backgroundColor: colors.brand },
  text: { color: colors.ink, fontWeight: '600' },
  textActive: { color: '#fff' },
});
