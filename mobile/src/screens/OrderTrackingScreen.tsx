import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Screen, SectionTitle} from '../components/ui';
import {orderStatuses, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function OrderTrackingScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Order Tracking">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card style={styles.hero}>
          <Text style={styles.heroTitle}>Bloom Kitchen is preparing your order</Text>
          <Text style={styles.heroText}>Estimated delivery: 25-35 min</Text>
        </Card>
        <SectionTitle title="Status timeline" />
        {orderStatuses.map((status, index) => (
          <View key={status} style={styles.step}>
            <View style={[styles.dot, index <= 2 && styles.dotActive]} />
            <View style={styles.stepCopy}>
              <Text style={styles.stepTitle}>{status}</Text>
              <Text style={styles.stepText}>
                {index <= 2 ? 'Updated just now' : 'Waiting for update'}
              </Text>
            </View>
          </View>
        ))}
        <Button label="View order history" onPress={() => navigate('history')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.ink,
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: '900',
  },
  heroText: {
    color: '#F8D7BF',
    marginTop: spacing.xs,
  },
  step: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  dot: {
    backgroundColor: colors.line,
    borderRadius: 8,
    height: 18,
    marginRight: spacing.md,
    marginTop: 4,
    width: 18,
  },
  dotActive: {
    backgroundColor: colors.orange,
  },
  stepCopy: {
    flex: 1,
  },
  stepTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '900',
  },
  stepText: {
    color: colors.muted,
    marginTop: 3,
  },
});
