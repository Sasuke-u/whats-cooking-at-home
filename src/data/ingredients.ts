import type { FridgeIngredient, IngredientCategory } from '../types/recipe';

/** The four pantry staples pre-selected in the Fridge by default. */
export const DEFAULT_STAPLE_IDS = ['salt', 'chilli-powder', 'turmeric', 'oil'] as const;

export const INGREDIENT_CATEGORY_LABELS: Record<IngredientCategory, string> = {
  staples: 'Pantry Staples',
  vegetables: 'Vegetables',
  greens: 'Greens & Herbs',
  'spices-aromatics': 'Spices & Aromatics',
  'grains-lentils': 'Dals & Grains',
  'dairy-pantry': 'Dairy & Pantry',
  proteins: 'Meat & Eggs',
};

export const INGREDIENT_CATEGORY_ORDER: IngredientCategory[] = [
  'vegetables',
  'greens',
  'spices-aromatics',
  'grains-lentils',
  'dairy-pantry',
  'proteins',
  'staples',
];

export const FRIDGE_INGREDIENTS: FridgeIngredient[] = [
  // Staples (pre-selected)
  { id: 'salt', name: 'Salt', category: 'staples', preselected: true },
  { id: 'chilli-powder', name: 'Chilli Powder', category: 'staples', preselected: true },
  { id: 'turmeric', name: 'Turmeric', category: 'staples', preselected: true },
  { id: 'oil', name: 'Oil', category: 'staples', preselected: true },

  // Vegetables
  { id: 'onion', name: 'Onion', category: 'vegetables' },
  { id: 'tomato', name: 'Tomato', category: 'vegetables' },
  { id: 'brinjal', name: 'Brinjal', category: 'vegetables' },
  { id: 'okra', name: 'Okra', category: 'vegetables' },
  { id: 'ivy-gourd', name: 'Ivy Gourd', category: 'vegetables' },
  { id: 'potato', name: 'Potato', category: 'vegetables' },
  { id: 'ridge-gourd', name: 'Ridge Gourd', category: 'vegetables' },
  { id: 'bottle-gourd', name: 'Bottle Gourd', category: 'vegetables' },
  { id: 'carrot', name: 'Carrot', category: 'vegetables' },
  { id: 'drumstick', name: 'Drumstick', category: 'vegetables' },
  { id: 'green-chilli', name: 'Green Chilli', category: 'vegetables' },
  { id: 'lemon', name: 'Lemon', category: 'vegetables' },

  // Fresh Herbs & Greens
  { id: 'curry-leaves', name: 'Curry Leaves', category: 'greens' },
  { id: 'coriander-leaves', name: 'Coriander Leaves', category: 'greens' },
  { id: 'mint-leaves', name: 'Mint Leaves', category: 'greens' },
  { id: 'spinach', name: 'Spinach', category: 'greens' },
  { id: 'gongura', name: 'Gongura (Sorrel Leaves)', category: 'greens' },

  // Eggs, Meat & Seafood
  { id: 'egg', name: 'Eggs', category: 'proteins' },
  { id: 'chicken', name: 'Chicken', category: 'proteins' },
  { id: 'mutton', name: 'Mutton', category: 'proteins' },
  { id: 'fish', name: 'Fish', category: 'proteins' },
  { id: 'prawns', name: 'Prawns', category: 'proteins' },

  // Rice, Lentils & Grains
  { id: 'rice', name: 'Rice', category: 'grains-lentils' },
  { id: 'basmati-rice', name: 'Basmati Rice', category: 'grains-lentils' },
  { id: 'toor-dal', name: 'Toor Dal', category: 'grains-lentils' },
  { id: 'green-gram', name: 'Whole Green Gram', category: 'grains-lentils' },
  { id: 'chana-dal', name: 'Chana Dal', category: 'grains-lentils' },
  { id: 'urad-dal', name: 'Urad Dal', category: 'grains-lentils' },
  { id: 'semolina', name: 'Semolina (Rava)', category: 'grains-lentils' },

  // Spices & Aromatics
  { id: 'garlic', name: 'Garlic', category: 'spices-aromatics' },
  { id: 'ginger', name: 'Ginger', category: 'spices-aromatics' },
  { id: 'ginger-garlic-paste', name: 'Ginger-Garlic Paste', category: 'spices-aromatics' },
  { id: 'mustard-seeds', name: 'Mustard Seeds', category: 'spices-aromatics' },
  { id: 'cumin-seeds', name: 'Cumin Seeds', category: 'spices-aromatics' },
  { id: 'fenugreek-seeds', name: 'Fenugreek Seeds', category: 'spices-aromatics' },
  { id: 'coriander-seeds', name: 'Coriander Seeds', category: 'spices-aromatics' },
  { id: 'coriander-powder', name: 'Coriander Powder', category: 'spices-aromatics' },
  { id: 'black-pepper', name: 'Black Pepper', category: 'spices-aromatics' },
  { id: 'garam-masala', name: 'Garam Masala', category: 'spices-aromatics' },
  { id: 'whole-spices', name: 'Whole Spices', category: 'spices-aromatics' },
  { id: 'red-chilli', name: 'Dry Red Chilli', category: 'spices-aromatics' },
  { id: 'asafoetida', name: 'Asafoetida (Hing)', category: 'spices-aromatics' },
  { id: 'sesame-seeds', name: 'Sesame Seeds', category: 'spices-aromatics' },
  { id: 'peanuts', name: 'Peanuts', category: 'spices-aromatics' },
  { id: 'cashews', name: 'Cashews', category: 'spices-aromatics' },
  { id: 'coconut', name: 'Grated Coconut', category: 'spices-aromatics' },

  // Dairy & Pantry Extras
  { id: 'tamarind', name: 'Tamarind', category: 'dairy-pantry' },
  { id: 'jaggery', name: 'Jaggery', category: 'dairy-pantry' },
  { id: 'yogurt', name: 'Yogurt (Curd)', category: 'dairy-pantry' },
  { id: 'milk', name: 'Milk', category: 'dairy-pantry' },
  { id: 'ghee', name: 'Ghee', category: 'dairy-pantry' },
];
