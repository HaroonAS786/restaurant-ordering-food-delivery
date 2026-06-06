import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, PriceRow, Screen, SectionTitle} from '../components/ui';
import {selectedItem, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function CartScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Cart">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Your order" action="Bloom Kitchen" />
        <Card>
          <View style={styles.row}>
            <View style={[styles.thumb, {backgroundColor: selectedItem.accent}]}>
              <Text style={styles.thumbText}>{selectedItem.name.slice(0, 1)}</Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.title}>{selectedItem.name}</Text>
              <Text style={styles.meta}>Qty 1 | Sauce on the side</Text>
              <Text style={styles.price}>{selectedItem.price}</Text>
            </View>
          </View>
        </Card>
        <Card>
          <PriceRow label="Subtotal" value="$14.50" />
          <PriceRow label="Delivery fee" value="$3.49" />
          <PriceRow label="Estimated tax" value="$1.16" />
          <PriceRow label="Total" value="$19.15" strong />
        </Card>
        <Button label="Apply coupon" onPress={() => navigate('coupon')} variant="outline" />
        <Button label="Pickup or delivery" onPress={() => navigate('fulfillment')} style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  thumb: {
    alignItems: 'center',
    borderRadius: 8,
    height: 78,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 78,
  },
  thumbText: {
    color: colors.surface,
    fontSize: 30,
    fontWeight: '900',
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    marginTop: 4,
  },
  price: {
    color: colors.orange,
    fontWeight: '900',
    marginTop: spacing.sm,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
