import { Animated, StyleSheet } from 'react-native';
import { colors } from './theme/colors';

export const homeScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
  },
  heading: {
    color: colors.textPrimary,
    fontWeight: '700',
    marginBottom: 8,
  },
  subheading: {
    color: colors.textSecondary,
    marginBottom: 16,
  },
  list: {
    flex: 1,
  },
  emptyState: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 24,
  },
});

export const addMenuFormStyles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: colors.secondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  button: {
    marginTop: 8,
    borderRadius: 8,
  },
  courseGroup: {
    marginBottom: 16,
  },
  sectionLabel: {
    marginBottom: 8,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  radioLabel: {
    color: colors.textPrimary,
  },
});

export const addMenuScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
  },
  title: {
    color: colors.textPrimary,
    fontWeight: '700',
    marginBottom: 12,
  },
  description: {
    color: colors.textSecondary,
    marginBottom: 24,
  },
});

export const menuItemCardStyles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: colors.secondary,
    borderColor: colors.border,
    borderRadius: 12,
  },
  description: {
    color: colors.textPrimary,
  },
});

export const getMenuItemCardAnimatedStyle = (opacity: Animated.Value) => [
  menuItemCardStyles.wrapper,
  { opacity },
];
