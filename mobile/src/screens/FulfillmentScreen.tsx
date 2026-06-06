import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Pill, Screen} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function FulfillmentScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  const [mode, setMode] = useState<'Delivery' | 'Pickup'>('Delivery');

  return (
    <Screen title="Pickup or Delivery">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.row}>
          <Pill label="Delivery" selected={mode === 'Delivery'} />
          <Pill label="Pickup" selected={mode === 'Pickup'} />
        </View>
        <Card>
          <Text style={styles.title}>{mode === 'Delivery' ? 'Deliver to Home' : 'Pickup at Bloom Kitchen'}</Text>
          <Text style={styles.subtitle}>
            {mode === 'Delivery'
              ? '900 East 6th Street, Austin. Leave at lobby desk.'
              : '128 Market Street, Austin. Ready at the counter.'}
          </Text>
          <Button
            label={mode === 'Delivery' ? 'Switch to pickup' : 'Switch to delivery'}
            onPress={() => setMode(mode === 'Delivery' ? 'Pickup' : 'Delivery')}
            variant="outline"
          />
        </Card>
        <Button label="Continue to checkout" onPress={() => navigate('checkout')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  title: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 21,
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
});
