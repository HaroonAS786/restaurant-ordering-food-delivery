import React, {useEffect} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Button} from '../components/ui';
import {colors, spacing} from '../theme/theme';

export function SplashScreen({onDone}: {onDone: () => void}) {
  useEffect(() => {
    const timer = setTimeout(onDone, 900);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <View style={styles.screen}>
      <View style={styles.mark}>
        <Text style={styles.markText}>B</Text>
      </View>
      <Text style={styles.title}>Bloom Delivery</Text>
      <Text style={styles.subtitle}>
        Premium ordering for cafes, ghost kitchens, bakeries, cloud kitchens, and local restaurants.
      </Text>
      <Button label="Start ordering" onPress={onDone} style={styles.button} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.ink,
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  mark: {
    alignItems: 'center',
    backgroundColor: colors.orange,
    borderRadius: 8,
    height: 72,
    justifyContent: 'center',
    marginBottom: spacing.lg,
    width: 72,
  },
  markText: {
    color: colors.surface,
    fontSize: 34,
    fontWeight: '900',
  },
  title: {
    color: colors.surface,
    fontSize: 38,
    fontWeight: '900',
  },
  subtitle: {
    color: '#F4D8C2',
    fontSize: 16,
    lineHeight: 24,
    marginTop: spacing.md,
  },
  button: {
    marginTop: spacing.xl,
  },
});
