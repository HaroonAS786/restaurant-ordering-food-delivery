import {colors} from '../theme/theme';

export type ScreenName =
  | 'splash'
  | 'onboarding'
  | 'auth'
  | 'home'
  | 'category'
  | 'details'
  | 'addons'
  | 'cart'
  | 'coupon'
  | 'fulfillment'
  | 'checkout'
  | 'tracking'
  | 'history'
  | 'profile';

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: string;
  eta: string;
  fee: string;
  accent: string;
  description: string;
}

export interface MenuItem {
  id: string;
  category: string;
  name: string;
  description: string;
  price: string;
  calories: string;
  popular: boolean;
  accent: string;
  addons: Array<{name: string; price: string}>;
}

export const restaurant: Restaurant = {
  id: 'bloom-kitchen',
  name: 'Bloom Kitchen',
  cuisine: 'Modern cafe',
  rating: '4.8',
  eta: '25-35 min',
  fee: '$3.49 delivery',
  accent: colors.orange,
  description:
    'Premium bowls, sourdough sandwiches, fresh bakery items, and fast local delivery.',
};

export const categories = ['Signature Bowls', 'Bakery', 'Drinks', 'Noodles'];

export const menuItems: MenuItem[] = [
  {
    id: 'harvest-bowl',
    category: 'Signature Bowls',
    name: 'Harvest Chicken Bowl',
    description: 'Herb chicken, roasted vegetables, quinoa, avocado, and lemon tahini.',
    price: '$14.50',
    calories: '620 cal',
    popular: true,
    accent: colors.orange,
    addons: [
      {name: 'Extra avocado', price: '$2.00'},
      {name: 'Double chicken', price: '$4.00'},
      {name: 'Sauce on the side', price: '$0.00'},
    ],
  },
  {
    id: 'miso-salmon',
    category: 'Signature Bowls',
    name: 'Miso Salmon Bowl',
    description: 'Miso salmon, sushi rice, cucumber, edamame, pickled ginger, and sesame.',
    price: '$17.25',
    calories: '690 cal',
    popular: true,
    accent: colors.green,
    addons: [
      {name: 'Extra salmon', price: '$5.00'},
      {name: 'Chili crisp', price: '$1.00'},
      {name: 'Brown rice swap', price: '$0.00'},
    ],
  },
  {
    id: 'almond-croissant',
    category: 'Bakery',
    name: 'Almond Croissant',
    description: 'Buttery croissant with almond cream and toasted almonds.',
    price: '$5.75',
    calories: '420 cal',
    popular: false,
    accent: colors.yellow,
    addons: [
      {name: 'Iced latte combo', price: '$4.00'},
      {name: 'Warm it up', price: '$0.00'},
    ],
  },
  {
    id: 'spicy-ramen',
    category: 'Noodles',
    name: 'Spicy Shoyu Ramen',
    description: 'Chicken broth, chili oil, noodles, egg, scallions, and bamboo shoots.',
    price: '$16.50',
    calories: '780 cal',
    popular: true,
    accent: colors.red,
    addons: [
      {name: 'Soft egg', price: '$2.00'},
      {name: 'Extra noodles', price: '$3.00'},
      {name: 'Make it extra spicy', price: '$0.00'},
    ],
  },
];

export const orderStatuses = [
  'Placed',
  'Confirmed',
  'Preparing',
  'Ready',
  'Out for delivery',
  'Completed',
];

export const orderHistory = [
  {id: 'ord-1042', title: 'Bloom Kitchen', total: '$24.18', status: 'Completed'},
  {id: 'ord-1038', title: 'Midnight Noodle Bar', total: '$19.92', status: 'Completed'},
];

export const selectedItem = menuItems[0];
