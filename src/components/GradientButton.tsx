import { Pressable, StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, fonts, radii, spacing } from '../theme/design';

export function GradientButton({ label, onPress }: { label: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }: { pressed: boolean }) => [styles.wrapper, pressed && styles.pressed]}>
      <LinearGradient colors={[colors.sunsetOrange, colors.electricPurple]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
        <Text style={styles.label}>{label}</Text>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: radii.pill,
    shadowColor: colors.sunsetOrange,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.36,
    shadowRadius: 18,
    elevation: 6
  },
  pressed: { transform: [{ scale: 0.98 }], opacity: 0.9 },
  gradient: { borderRadius: radii.pill, paddingHorizontal: spacing.stackLg, paddingVertical: 14, alignItems: 'center' },
  label: { color: colors.onSurface, fontFamily: fonts.label, fontSize: 14, letterSpacing: 1.1, textTransform: 'uppercase' }
});
