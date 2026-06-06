import React, {useCallback, useState} from 'react';
import {SafeAreaView, StatusBar, StyleSheet, View} from 'react-native';
import {BottomNav} from './src/components/BottomNav';
import {MenuItem, ScreenName, selectedItem} from './src/data/demoData';
import {AddonsScreen} from './src/screens/AddonsScreen';
import {AuthScreen} from './src/screens/AuthScreen';
import {CartScreen} from './src/screens/CartScreen';
import {CheckoutScreen} from './src/screens/CheckoutScreen';
import {CouponScreen} from './src/screens/CouponScreen';
import {FoodDetailsScreen} from './src/screens/FoodDetailsScreen';
import {FulfillmentScreen} from './src/screens/FulfillmentScreen';
import {HomeScreen} from './src/screens/HomeScreen';
import {MenuCategoryScreen} from './src/screens/MenuCategoryScreen';
import {OnboardingScreen} from './src/screens/OnboardingScreen';
import {OrderHistoryScreen} from './src/screens/OrderHistoryScreen';
import {OrderTrackingScreen} from './src/screens/OrderTrackingScreen';
import {ProfileScreen} from './src/screens/ProfileScreen';
import {SplashScreen} from './src/screens/SplashScreen';
import {colors} from './src/theme/theme';

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('splash');
  const [activeItem, setActiveItem] = useState<MenuItem>(selectedItem);

  const navigate = useCallback((next: ScreenName) => setScreen(next), []);
  const openItem = useCallback((item: MenuItem) => {
    setActiveItem(item);
    setScreen('details');
  }, []);

  const content = (() => {
    switch (screen) {
      case 'splash':
        return <SplashScreen onDone={() => navigate('onboarding')} />;
      case 'onboarding':
        return <OnboardingScreen navigate={navigate} />;
      case 'auth':
        return <AuthScreen navigate={navigate} />;
      case 'home':
        return <HomeScreen navigate={navigate} openItem={openItem} />;
      case 'category':
        return <MenuCategoryScreen openItem={openItem} />;
      case 'details':
        return <FoodDetailsScreen item={activeItem} navigate={navigate} />;
      case 'addons':
        return <AddonsScreen item={activeItem} navigate={navigate} />;
      case 'cart':
        return <CartScreen navigate={navigate} />;
      case 'coupon':
        return <CouponScreen navigate={navigate} />;
      case 'fulfillment':
        return <FulfillmentScreen navigate={navigate} />;
      case 'checkout':
        return <CheckoutScreen navigate={navigate} />;
      case 'tracking':
        return <OrderTrackingScreen navigate={navigate} />;
      case 'history':
        return <OrderHistoryScreen navigate={navigate} />;
      case 'profile':
        return <ProfileScreen navigate={navigate} />;
      default:
        return <HomeScreen navigate={navigate} openItem={openItem} />;
    }
  })();

  const showNav = ![
    'splash',
    'onboarding',
    'auth',
    'details',
    'addons',
    'coupon',
    'fulfillment',
    'checkout',
    'tracking',
  ].includes(screen);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.app}>{content}</View>
      {showNav ? <BottomNav active={screen} navigate={navigate} /> : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: colors.background,
    flex: 1,
  },
  app: {
    flex: 1,
  },
});
