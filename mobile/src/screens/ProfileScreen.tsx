import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Screen, SectionTitle} from '../components/ui';
import {ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function ProfileScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Profile">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <View style={styles.row}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>A</Text>
            </View>
            <View style={styles.copy}>
              <Text style={styles.name}>Ava Morgan</Text>
              <Text style={styles.meta}>customer@food.test</Text>
              <Text style={styles.meta}>Home delivery | Austin</Text>
            </View>
          </View>
        </Card>
        <SectionTitle title="Account" />
        <Card>
          <Text style={styles.item}>Saved addresses</Text>
          <Text style={styles.item}>Payment methods</Text>
          <Text style={styles.item}>Push notification preferences</Text>
          <Text style={styles.item}>Favorite restaurants</Text>
        </Card>
        <Button label="Order history" onPress={() => navigate('history')} />
        <Button label="Start new order" onPress={() => navigate('home')} variant="outline" style={styles.gap} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: colors.orange,
    borderRadius: 8,
    height: 66,
    justifyContent: 'center',
    marginRight: spacing.md,
    width: 66,
  },
  avatarText: {
    color: colors.surface,
    fontSize: 28,
    fontWeight: '900',
  },
  copy: {
    flex: 1,
  },
  name: {
    color: colors.ink,
    fontSize: 22,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    marginTop: 4,
  },
  item: {
    borderBottomColor: colors.line,
    borderBottomWidth: 1,
    color: colors.ink,
    fontWeight: '800',
    paddingVertical: spacing.md,
  },
  gap: {
    marginTop: spacing.sm,
  },
});
