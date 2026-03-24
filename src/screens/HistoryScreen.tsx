import { Ionicons } from '@expo/vector-icons';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { HistoryCard } from '../components/HistoryCard';
import { historyGroups } from '../data/mockData';
import { colors, radius, spacing, typography } from '../theme';

type HistoryScreenProps = {
  onBack: () => void;
};

export function HistoryScreen({ onBack }: HistoryScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack} style={({ pressed }) => [styles.backButton, pressed && styles.headerPressed]}>
          <Ionicons color={colors.text} name="chevron-back" size={24} />
        </Pressable>

        <View style={styles.profileWrap}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <View style={styles.profileTextWrap}>
            <Text numberOfLines={1} style={styles.email}>
              achi.teruashvili777@gmail.com
            </Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>აქტიური</Text>
            </View>
          </View>
        </View>

        <View style={styles.flagWrap}>
          <Text style={styles.flag}>🇬🇪</Text>
        </View>
      </View>

      <ScrollView
        bounces={false}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {historyGroups.map((group) => (
          <View key={`${group.title}-${group.items.length}`} style={styles.section}>
            <Text style={styles.sectionTitle}>{group.title}</Text>
            <View style={styles.sectionBody}>
              {group.items.map((item) => (
                <HistoryCard key={item} text={item} />
              ))}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.homeIndicator}>
        <View style={styles.homeIndicatorPill} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.historyBackground,
    paddingTop: Platform.OS === 'android' ? spacing.lg : spacing.sm,
  },
  header: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  headerPressed: {
    opacity: 0.7,
  },
  profileWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    columnGap: spacing.sm,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.avatar,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
  },
  profileTextWrap: {
    flex: 1,
  },
  email: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '600',
  },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 2,
    paddingHorizontal: spacing.sm,
    minHeight: 16,
    borderRadius: radius.pill,
    backgroundColor: colors.badge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    ...typography.micro,
    color: colors.card,
  },
  flagWrap: {
    width: 28,
    alignItems: 'center',
  },
  flag: {
    fontSize: 22,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.body,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  sectionBody: {
    rowGap: spacing.md,
  },
  homeIndicator: {
    alignItems: 'center',
    paddingBottom: spacing.sm,
  },
  homeIndicatorPill: {
    width: 126,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: '#B9B9B9',
  },
});
