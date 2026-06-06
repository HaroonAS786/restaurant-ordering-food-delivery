import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import {colors, shadow, spacing} from '../theme/theme';

export function Screen({
  title,
  action,
  children,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.screen}>
      {title ? (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{title}</Text>
          {action}
        </View>
      ) : null}
      {children}
    </View>
  );
}

export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'dark' | 'outline';
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        variant === 'dark' && styles.buttonDark,
        variant === 'outline' && styles.buttonOutline,
        style,
      ]}>
      <Text style={[styles.buttonText, variant === 'outline' && styles.buttonTextOutline]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function Pill({
  label,
  selected,
}: {
  label: string;
  selected?: boolean;
}) {
  return (
    <View style={[styles.pill, selected && styles.pillSelected]}>
      <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{label}</Text>
    </View>
  );
}

export function SectionTitle({title, action}: {title: string; action?: string}) {
  return (
    <View style={styles.sectionRow}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action ? <Text style={styles.sectionAction}>{action}</Text> : null}
    </View>
  );
}

export function SearchInput({placeholder}: {placeholder: string}) {
  return (
    <View style={styles.search}>
      <Text style={styles.searchMark}>S</Text>
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        style={styles.searchInput}
      />
    </View>
  );
}

export function HorizontalPills({items, selected}: {items: string[]; selected?: string}) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillScroll}>
      {items.map((item) => (
        <Pill key={item} label={item} selected={item === selected} />
      ))}
    </ScrollView>
  );
}

export function PriceRow({
  label,
  value,
  strong,
}: {
  label: string;
  value: string;
  strong?: boolean;
}) {
  return (
    <View style={styles.priceRow}>
      <Text style={[styles.priceLabel, strong && styles.priceStrong]}>{label}</Text>
      <Text style={[styles.priceValue, strong && styles.priceStrong]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  headerTitle: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '900',
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: spacing.md,
    padding: spacing.md,
    ...shadow,
  },
  button: {
    alignItems: 'center',
    backgroundColor: colors.orange,
    borderRadius: 8,
    minHeight: 50,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
  },
  buttonDark: {
    backgroundColor: colors.ink,
  },
  buttonOutline: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
  },
  buttonText: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '900',
  },
  buttonTextOutline: {
    color: colors.ink,
  },
  pill: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    marginRight: spacing.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  pillSelected: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  pillText: {
    color: colors.ink,
    fontWeight: '800',
  },
  pillTextSelected: {
    color: colors.surface,
  },
  sectionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    marginTop: spacing.sm,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  sectionAction: {
    color: colors.orange,
    fontWeight: '900',
  },
  search: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    marginBottom: spacing.md,
    minHeight: 52,
    paddingHorizontal: spacing.md,
  },
  searchMark: {
    color: colors.orange,
    fontWeight: '900',
    marginRight: spacing.sm,
  },
  searchInput: {
    color: colors.ink,
    flex: 1,
    fontSize: 15,
  },
  pillScroll: {
    marginBottom: spacing.md,
  },
  priceRow: {
    alignItems: 'center',
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  priceLabel: {
    color: colors.muted,
  },
  priceValue: {
    color: colors.ink,
    fontWeight: '800',
  },
  priceStrong: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
});
