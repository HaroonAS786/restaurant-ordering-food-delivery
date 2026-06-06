import React from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {Button, Card, Screen, SectionTitle} from '../components/ui';
import {orderHistory, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function OrderHistoryScreen({navigate}: {navigate: (screen: ScreenName) => void}) {
  return (
    <Screen title="Orders">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SectionTitle title="Recent orders" />
        {orderHistory.map(order => (
          <Card key={order.id}>
            <View style={styles.row}>
              <View>
                <Text style={styles.title}>{order.title}</Text>
                <Text style={styles.meta}>{order.id} | {order.status}</Text>
              </View>
              <Text style={styles.total}>{order.total}</Text>
            </View>
          </Card>
        ))}
        <Button label="Track active order" onPress={() => navigate('tracking')} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '900',
  },
  meta: {
    color: colors.muted,
    marginTop: spacing.xs,
  },
  total: {
    color: colors.orange,
    fontWeight: '900',
  },
});
