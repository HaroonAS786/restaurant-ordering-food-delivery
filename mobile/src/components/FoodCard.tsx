import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {MenuItem} from '../data/demoData';
import {colors, spacing} from '../theme/theme';
import {Card, Pill} from './ui';

export function FoodCard({
  item,
  onPress,
  compact,
}: {
  item: MenuItem;
  onPress: () => void;
  compact?: boolean;
}) {
  return (
    <Pressable onPress={onPress}>
      <Card>
        <View style={styles.row}>
          <View style={[styles.image, {backgroundColor: item.accent}]}>
            <Text style={styles.imageText}>{item.name.slice(0, 1)}</Text>
          </View>
          <View style={styles.copy}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
            {!compact ? (
              <Text style={styles.description} numberOfLines={2}>
                {item.description}
              </Text>
            ) : null}
            <View style={styles.meta}>
              <Text style={styles.calories}>{item.calories}</Text>
              {item.popular ? <Pill label="Popular" selected /> : null}
            </View>
          </View>
        </View>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  image: {
    alignItems: 'center',
    borderRadius: 8,
    height: 92,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 92,
  },
  imageText: {
    color: colors.surface,
    fontSize: 34,
    fontWeight: '900',
  },
  copy: {
    flex: 1,
  },
  titleRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.ink,
    flex: 1,
    fontSize: 17,
    fontWeight: '900',
    paddingRight: spacing.sm,
  },
  price: {
    color: colors.orange,
    fontWeight: '900',
  },
  description: {
    color: colors.muted,
    lineHeight: 20,
    marginTop: spacing.xs,
  },
  meta: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: spacing.sm,
  },
  calories: {
    color: colors.muted,
    fontWeight: '800',
    marginRight: spacing.sm,
  },
});
