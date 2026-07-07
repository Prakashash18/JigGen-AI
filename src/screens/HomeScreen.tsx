import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';
import { featurePlan, puzzleCards } from '../data/features';
import { colors, fonts, radii, spacing } from '../theme/design';

export function HomeScreen() {
  return (
    <LinearGradient colors={[colors.deepVoid, colors.surface]} style={styles.root}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.kicker}>JIGGEN MOBILE</Text>
          <Text style={styles.title}>Snap AI puzzles into share-worthy moments.</Text>
          <Text style={styles.body}>A cross-platform starter for iOS, Android, and web built from the Electric Jig design guide.</Text>
        </View>

        <GlassCard style={styles.heroCard}>
          <Text style={styles.cardLabel}>TODAY'S CREATION</Text>
          <View style={styles.canvas}>
            <View style={[styles.piece, styles.pieceOne]} />
            <View style={[styles.piece, styles.pieceTwo]} />
            <View style={[styles.piece, styles.pieceThree]} />
            <Text style={styles.snapText}>SNAP!</Text>
          </View>
          <GradientButton label="Create a Puzzle" />
        </GlassCard>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Collection</Text>
          <Text style={styles.sectionMeta}>3 active</Text>
        </View>
        {puzzleCards.map((card) => (
          <GlassCard key={card.title} style={styles.puzzleCard}>
            <View style={styles.cardRow}>
              <View>
                <Text style={styles.puzzleTitle}>{card.title}</Text>
                <Text style={styles.body}>{card.pieces} pieces</Text>
              </View>
              <Text style={[styles.progressValue, { color: card.accent }]}>{Math.round(card.progress * 100)}%</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${card.progress * 100}%`, backgroundColor: card.accent }]} />
            </View>
          </GlassCard>
        ))}

        <Text style={styles.sectionTitle}>Feature build plan</Text>
        {featurePlan.map((feature) => (
          <GlassCard key={feature.title} style={styles.planCard}>
            <Text style={styles.puzzleTitle}>{feature.title}</Text>
            {feature.steps.map((step, index) => <Text key={step} style={styles.step}>{index + 1}. {step}</Text>)}
          </GlassCard>
        ))}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: spacing.containerMargin, paddingTop: 64, gap: spacing.stackMd },
  header: { gap: spacing.stackSm },
  kicker: { color: colors.neonBlue, fontFamily: fonts.label, fontSize: 12, letterSpacing: 1.4 },
  title: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 42, lineHeight: 42, letterSpacing: -1.4 },
  body: { color: colors.onSurfaceVariant, fontFamily: fonts.body, fontSize: 15, lineHeight: 22 },
  heroCard: { gap: spacing.stackMd },
  cardLabel: { color: colors.sunsetOrange, fontFamily: fonts.label, letterSpacing: 1.3, fontSize: 12 },
  canvas: { height: 220, borderRadius: radii.lg, overflow: 'hidden', backgroundColor: 'rgba(23,8,29,0.86)', alignItems: 'center', justifyContent: 'center' },
  piece: { position: 'absolute', width: 104, height: 92, borderRadius: 28, opacity: 0.9 },
  pieceOne: { backgroundColor: colors.electricPurple, left: 42, top: 46, transform: [{ rotate: '-12deg' }] },
  pieceTwo: { backgroundColor: colors.neonBlue, right: 46, top: 58, transform: [{ rotate: '10deg' }] },
  pieceThree: { backgroundColor: colors.sunsetOrange, bottom: 42, transform: [{ rotate: '4deg' }] },
  snapText: { color: colors.onSurface, fontFamily: fonts.display, fontSize: 48, textShadowColor: colors.successGreen, textShadowRadius: 18 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sectionTitle: { color: colors.onSurface, fontFamily: fonts.headline, fontSize: 24, lineHeight: 30 },
  sectionMeta: { color: colors.neonBlue, fontFamily: fonts.label },
  puzzleCard: { gap: spacing.stackMd },
  cardRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  puzzleTitle: { color: colors.onSurface, fontFamily: fonts.headline, fontSize: 18, lineHeight: 24 },
  progressValue: { fontFamily: fonts.label, fontSize: 18 },
  progressTrack: { height: 6, backgroundColor: colors.deepVoid, borderRadius: radii.pill, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: radii.pill },
  planCard: { gap: spacing.stackSm },
  step: { color: colors.onSurfaceVariant, fontFamily: fonts.body, fontSize: 14, lineHeight: 21 }
});
