import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, TextInput} from 'react-native';
import {Button, Card, Pill} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function AuthScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  const [signup, setSignup] = useState(true);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{signup ? 'Create your food account' : 'Welcome back'}</Text>
      <Text style={styles.subtitle}>
        Save favorites, reorder quickly, apply coupons, and track every delivery.
      </Text>
      <Card>
        <Pill label="Customer" selected />
        {signup ? <TextInput style={styles.input} placeholder="Full name" /> : null}
        <TextInput style={styles.input} placeholder="Email address" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Password" secureTextEntry />
        <Button label={signup ? 'Create account' : 'Sign in'} onPress={() => navigate('home')} />
      </Card>
      <Button
        label={signup ? 'Already have an account' : 'Create new account'}
        onPress={() => setSignup(value => !value)}
        variant="outline"
      />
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
    paddingTop: 80,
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
  input: {
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.ink,
    marginTop: spacing.md,
    minHeight: 50,
    paddingHorizontal: spacing.md,
  },
});
