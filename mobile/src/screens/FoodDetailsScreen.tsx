import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Pill, Screen, SectionTitle} from '../components/ui';
import {MenuItem, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function FoodDetailsScreen({
  item,
  navigate,
}: {
  item: MenuItem;
  navigate: (screen: ScreenName) => void;
}) {
  return (
    <Screen title="Item Details">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={[styles.hero, {backgroundColor: item.accent}]}>
          <Text style={styles.heroLetter}>{item.name.slice(0, 1)}</Text>
          <Text style={styles.heroTitle}>{item.name}</Text>
          <Text style={styles.heroMeta}>{item.calories}</Text>
        </Card>
        <Text style={styles.price}>{item.price}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <SectionTitle title="Good with" />
        <View style={styles.wrap}>
          {item.addons.map(addon => (
            <Pill key={addon.name} label={`${addon.name} ${addon.price}`} />
          ))}
        </View>
        <Button label="Customize add-ons" onPress={() => navigate('addons')} />
        <Button label="Add to cart" onPress={() => navigate('cart')} variant="dark" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    minHeight: 240,
    justifyContent: 'flex-end',
  },
  heroLetter: {
    color: colors.surface,
    fontSize: 64,
    fontWeight: '900',
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 30,
    fontWeight: '900',
  },
  heroMeta: {
    color: '#FFF7EF',
    marginTop: spacing.xs,
  },
  price: {
    color: colors.orange,
    fontSize: 28,
    fontWeight: '900',
    marginBottom: spacing.sm,
  },
  description: {
    color: colors.ink,
    lineHeight: 22,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
