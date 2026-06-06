import React from 'react';
import {ScrollView, StyleSheet, Text} from 'react-native';
import {Button, Card, PriceRow, Screen} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function CheckoutScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Checkout">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={styles.title}>Payment-ready checkout</Text>
          <Text style={styles.subtitle}>
            Card, wallet, and provider token flows can connect through /payments/create-intent.
          </Text>
        </Card>
        <Card>
          <PriceRow label="Subtotal" value="$14.50" />
          <PriceRow label="Discount" value="-$2.18" />
          <PriceRow label="Delivery fee" value="$3.49" />
          <PriceRow label="Tax" value="$0.99" />
          <PriceRow label="Total" value="$16.80" strong />
        </Card>
        <Button label="Place order" onPress={() => navigate('tracking')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 21,
    marginTop: spacing.xs,
  },
});
