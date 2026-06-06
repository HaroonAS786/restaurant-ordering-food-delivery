import { db, enrichMenuItem, enrichRestaurant } from "../data/store";
import { notFound } from "../utils/httpError";

export const listRestaurants = () =>
  [...db.restaurants.values()]
    .sort((a, b) => Number(b.openNow) - Number(a.openNow) || b.rating - a.rating)
    .map(enrichRestaurant);

export const getRestaurant = (restaurantId: string) => {
  const restaurant = db.restaurants.get(restaurantId);

  if (!restaurant) {
    throw notFound("Restaurant not found");
  }

  return enrichRestaurant(restaurant);
};

export const getRestaurantMenu = (restaurantId: string) => {
  const restaurant = db.restaurants.get(restaurantId);

  if (!restaurant) {
    throw notFound("Restaurant not found");
  }

  const categories = [...db.menuCategories.values()]
    .filter((category) => category.restaurantId === restaurantId)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((category) => ({
      ...category,
      items: [...db.menuItems.values()]
        .filter((item) => item.menuCategoryId === category.id && item.available)
        .sort((a, b) => Number(b.popular) - Number(a.popular) || a.name.localeCompare(b.name))
        .map(enrichMenuItem)
    }));

  return {
    restaurant: enrichRestaurant(restaurant),
    categories
  };
};
