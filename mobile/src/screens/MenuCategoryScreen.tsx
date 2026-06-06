import React from 'react';
import {ScrollView} from 'react-native';
import {FoodCard} from '../components/FoodCard';
import {HorizontalPills, Screen, SearchInput, SectionTitle} from '../components/ui';
import {categories, menuItems, MenuItem} from '../data/demoData';

export function MenuCategoryScreen({openItem}: {openItem: (item: MenuItem) => void}) {
  return (
    <Screen title="Menu">
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchInput placeholder="Search menu items" />
        <HorizontalPills items={categories} selected="Signature Bowls" />
        <SectionTitle title="Signature Bowls" />
        {menuItems.map(item => (
          <FoodCard key={item.id} item={item} onPress={() => openItem(item)} />
        ))}
      </ScrollView>
    </Screen>
  );
}
