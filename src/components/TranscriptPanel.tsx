import { Feather } from '@expo/vector-icons';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { PrototypeMode, TranscriptSource } from '../data/mockData';
import { colors, radius, spacing, typography } from '../theme';
import { StatusWave } from './StatusWave';

type TranscriptPanelProps = {
  mode: PrototypeMode;
  text: string;
  source: TranscriptSource;
};

const sourceLabel: Record<TranscriptSource, string> = {
  mic: 'მიკროფონი',
  audio: 'აუდიო ფაილი',
  youtube: 'YouTube Link',
};

export function TranscriptPanel({ mode, text, source }: TranscriptPanelProps) {
  if (mode === 'idle') {
    return (
      <View style={styles.idleWrap}>
        <View style={styles.idleRow}>
          <Feather color={colors.primary} name="mic" size={18} />
          <Text style={styles.idleText}>დაიწყე ჩაწერა...</Text>
        </View>
      </View>
    );
  }

  if (mode === 'processing') {
    return (
      <View style={styles.processingWrap}>
        <View style={styles.processingCard}>
          <StatusWave active color={colors.primary} />
          <Text style={styles.processingTitle}>მუშავდება</Text>
          <Text style={styles.processingText}>
            დემო პროტოტიპი ამ ეტაპზე მხოლოდ სტატუსის ილუზიას აჩვენებს.
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      {mode === 'recording' ? (
        <View style={styles.liveRow}>
          <View style={styles.liveBadge}>
            <StatusWave active color={colors.primary} compact />
            <Text style={styles.liveLabel}>ცოცხალი ჩაწერა</Text>
          </View>
          <Text style={styles.sourceLabel}>{sourceLabel[source]}</Text>
        </View>
      ) : null}

      <View style={styles.textFrame}>
        <ScrollView
          bounces={false}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.transcript}>{text}</Text>
        </ScrollView>
        <View style={styles.scrollTrack}>
          <View style={[styles.scrollThumb, mode === 'recording' && styles.scrollThumbRecording]} />
        </View>
      </View>

      {mode === 'ready' ? (
        <View style={styles.playbackWrap}>
          <View style={styles.playRow}>
            <View style={styles.playButton}>
              <Feather color={colors.card} name="play" size={18} />
            </View>
            <View style={styles.progressWrap}>
              <View style={styles.progressTrack}>
                <View style={styles.progressFill} />
                <View style={styles.progressKnob} />
              </View>
              <Text style={styles.timeLabel}>00:00</Text>
            </View>
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
  },
  idleWrap: {
    flex: 1,
    paddingTop: spacing.sm,
  },
  idleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
  idleText: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
  processingWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: spacing.xxxl,
  },
  processingCard: {
    width: '100%',
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.primarySoft,
    backgroundColor: colors.primaryWash,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxl,
    rowGap: spacing.md,
  },
  processingTitle: {
    ...typography.title,
    color: colors.text,
  },
  processingText: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  liveRow: {
    marginTop: spacing.xs,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  liveBadge: {
    paddingHorizontal: spacing.md,
    minHeight: 32,
    borderRadius: radius.pill,
    backgroundColor: colors.primaryWash,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
  liveLabel: {
    ...typography.caption,
    color: colors.primaryStrong,
  },
  sourceLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  textFrame: {
    flex: 1,
    position: 'relative',
  },
  scrollContent: {
    paddingRight: spacing.xl,
    paddingBottom: spacing.xl,
  },
  transcript: {
    ...typography.body,
    color: colors.text,
  },
  scrollTrack: {
    position: 'absolute',
    right: 0,
    top: 12,
    bottom: 20,
    width: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.scrollbarTrack,
  },
  scrollThumb: {
    marginTop: 224,
    width: 5,
    height: 30,
    borderRadius: radius.pill,
    backgroundColor: colors.scrollbarThumb,
  },
  scrollThumbRecording: {
    marginTop: 0,
    height: 24,
  },
  playbackWrap: {
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  playRow: {
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.md,
  },
  playButton: {
    width: 34,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressWrap: {
    flex: 1,
  },
  progressTrack: {
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
    justifyContent: 'center',
  },
  progressFill: {
    width: '18%',
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  progressKnob: {
    position: 'absolute',
    left: '18%',
    marginLeft: -6,
    width: 12,
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.primary,
  },
  timeLabel: {
    ...typography.caption,
    marginTop: spacing.xs,
    color: colors.textSecondary,
  },
});
