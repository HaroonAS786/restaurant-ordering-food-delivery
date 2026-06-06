import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput} from 'react-native';
import {Button, Card, Screen} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function CouponScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  const [applied, setApplied] = useState(false);

  return (
    <Screen title="Coupon">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={styles.title}>Have a promo code?</Text>
          <Text style={styles.subtitle}>Try WELCOME15 or LOCAL5 in the demo API.</Text>
          <TextInput
            style={styles.input}
            placeholder="WELCOME15"
            placeholderTextColor={colors.muted}
            autoCapitalize="characters"
          />
          <Button label="Apply coupon" onPress={() => setApplied(true)} />
        </Card>
        {applied ? (
          <Card style={styles.success}>
            <Text style={styles.successTitle}>Coupon applied</Text>
            <Text style={styles.subtitle}>15% off has been added to your cart.</Text>
          </Card>
        ) : null}
        <Button label="Continue" onPress={() => navigate('fulfillment')} variant="dark" />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    lineHeight: 21,
    marginBottom: spacing.md,
    marginTop: spacing.xs,
  },
  input: {
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.ink,
    marginBottom: spacing.md,
    minHeight: 50,
    paddingHorizontal: spacing.md,
  },
  success: {
    borderColor: colors.green,
  },
  successTitle: {
    color: colors.green,
    fontSize: 18,
    fontWeight: '900',
  },
});
