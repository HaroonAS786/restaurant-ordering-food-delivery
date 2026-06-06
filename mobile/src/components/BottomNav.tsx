import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {ScreenName} from '../data/demoData';
import {colors} from '../theme/theme';

const tabs: Array<{label: string; screen: ScreenName}> = [
  {label: 'Home', screen: 'home'},
  {label: 'Menu', screen: 'category'},
  {label: 'Cart', screen: 'cart'},
  {label: 'Orders', screen: 'history'},
  {label: 'Profile', screen: 'profile'},
];

export function BottomNav({
  active,
  navigate,
}: {
  active: ScreenName;
  navigate: (screen: ScreenName) => void;
}) {
  return (
    <View style={styles.nav}>
      {tabs.map(tab => {
        const selected = active === tab.screen;
        return (
          <Pressable key={tab.screen} style={styles.item} onPress={() => navigate(tab.screen)}>
            <View style={[styles.dot, selected && styles.dotActive]} />
            <Text style={[styles.label, selected && styles.labelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    backgroundColor: colors.surface,
    borderTopColor: colors.line,
    borderTopWidth: 1,
    flexDirection: 'row',
    minHeight: 72,
    paddingTop: 8,
  },
  item: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  dot: {
    backgroundColor: colors.line,
    borderRadius: 8,
    height: 6,
    marginBottom: 7,
    width: 22,
  },
  dotActive: {
    backgroundColor: colors.orange,
  },
  label: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
  },
  labelActive: {
    color: colors.orange,
  },
});
