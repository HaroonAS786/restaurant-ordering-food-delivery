import React, {useState} from 'react';
import {ScrollView, StyleSheet, Switch, Text, TextInput, View} from 'react-native';
import {Button, Card, Screen} from '../components/ui';
import {MenuItem, ScreenName} from '../data/demoData';
import {colors, spacing} from '../theme/theme';

export function AddonsScreen({
  item,
  navigate,
}: {
  item: MenuItem;
  navigate: (screen: ScreenName) => void;
}) {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  return (
    <Screen title="Customize">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Card>
          <Text style={styles.title}>{item.name}</Text>
          <Text style={styles.subtitle}>Choose add-ons and special instructions.</Text>
        </Card>
        {item.addons.map(addon => (
          <Card key={addon.name}>
            <View style={styles.row}>
              <View style={styles.copy}>
                <Text style={styles.addon}>{addon.name}</Text>
                <Text style={styles.price}>{addon.price}</Text>
              </View>
              <Switch
                value={Boolean(selected[addon.name])}
                onValueChange={value => setSelected(current => ({...current, [addon.name]: value}))}
                trackColor={{false: colors.line, true: colors.orange}}
              />
            </View>
          </Card>
        ))}
        <TextInput
          multiline
          style={styles.instructions}
          placeholder="Special instructions"
          placeholderTextColor={colors.muted}
        />
        <Button label="Add customized item" onPress={() => navigate('cart')} />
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
    marginTop: spacing.xs,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  copy: {
    flex: 1,
  },
  addon: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '900',
  },
  price: {
    color: colors.muted,
    marginTop: 3,
  },
  instructions: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderRadius: 8,
    borderWidth: 1,
    color: colors.ink,
    marginBottom: spacing.md,
    minHeight: 110,
    padding: spacing.md,
    textAlignVertical: 'top',
  },
});
