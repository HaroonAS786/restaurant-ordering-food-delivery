import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

const cards = [
  {
    title: 'Browse menus fast',
    body: 'Open restaurant profiles, scan categories, and compare popular food cards quickly.',
    color: colors.orange,
  },
  {
    title: 'Customize every item',
    body: 'Choose add-ons, special instructions, pickup or delivery, and coupon savings.',
    color: colors.green,
  },
  {
    title: 'Track live order status',
    body: 'Use a real-time-ready order timeline for placed, preparing, ready, delivery, and completed states.',
    color: colors.red,
  },
];

export function OnboardingScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>A smoother food ordering flow</Text>
      <Text style={styles.subtitle}>
        Built for premium restaurant, cafe, ghost kitchen, and cloud kitchen demos.
      </Text>
      {cards.map(card => (
        <Card key={card.title}>
          <View style={[styles.badge, {backgroundColor: card.color}]} />
          <Text style={styles.cardTitle}>{card.title}</Text>
          <Text style={styles.cardBody}>{card.body}</Text>
        </Card>
      ))}
      <Button label="Create account" onPress={() => navigate('auth')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.background,
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingTop: 72,
  },
  title: {
    color: colors.ink,
    fontSize: 32,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 22,
    marginBottom: spacing.lg,
    marginTop: spacing.sm,
  },
  badge: {
    borderRadius: 8,
    height: 12,
    marginBottom: spacing.md,
    width: 64,
  },
  cardTitle: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  cardBody: {
    color: colors.muted,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
});
