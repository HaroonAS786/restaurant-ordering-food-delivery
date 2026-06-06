import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {FoodCard} from '../components/FoodCard';
import {Button, Card, HorizontalPills, Screen, SearchInput, SectionTitle} from '../components/ui';
import {categories, menuItems, restaurant, ScreenName, MenuItem} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function HomeScreen({
  navigate,
  openItem,
}: {
  navigate: (screen: ScreenName) => void;
  openItem: (item: MenuItem) => void;
}) {
  return (
    <Screen title="Bloom Delivery" action={<Button label="Cart" onPress={() => navigate('cart')} variant="outline" />}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={[styles.hero, {backgroundColor: restaurant.accent}]}>
          <Text style={styles.heroName}>{restaurant.name}</Text>
          <Text style={styles.heroBody}>{restaurant.description}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.meta}>{restaurant.rating} rating</Text>
            <Text style={styles.meta}>{restaurant.eta}</Text>
            <Text style={styles.meta}>{restaurant.fee}</Text>
          </View>
        </Card>
        <SearchInput placeholder="Search bowls, noodles, bakery, drinks" />
        <HorizontalPills items={categories} selected="Signature Bowls" />
        <SectionTitle title="Popular now" action="See menu" />
        {menuItems.filter(item => item.popular).map(item => (
          <FoodCard key={item.id} item={item} onPress={() => openItem(item)} />
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    minHeight: 190,
    justifyContent: 'flex-end',
  },
  heroName: {
    color: colors.surface,
    fontSize: 30,
    fontWeight: '900',
  },
  heroBody: {
    color: '#FFF1E8',
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  meta: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    borderRadius: 8,
    color: colors.surface,
    fontWeight: '900',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
});
