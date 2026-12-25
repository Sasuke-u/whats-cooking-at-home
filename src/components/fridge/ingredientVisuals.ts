export type IngredientShape =
  | 'jar'
  | 'bottle'
  | 'bowl'
  | 'round'
  | 'elongated'
  | 'leaves'
  | 'tray'
  | 'eggTray'
  | 'carton'
  | 'bulb'
  | 'packet';

export interface IngredientVisual {
  shape: IngredientShape;
  color: string;
  accent?: string;
}

export const INGREDIENT_VISUALS: Record<string, IngredientVisual> = {
  // Staples
  salt: { shape: 'jar', color: '#F7F3E8', accent: '#2B1A12' },
  'chilli-powder': { shape: 'jar', color: '#B71C1C', accent: '#F2A900' },
  turmeric: { shape: 'jar', color: '#F2A900', accent: '#2B1A12' },
  oil: { shape: 'bottle', color: '#E0A422', accent: '#C62828' },

  // Vegetables
  onion: { shape: 'bulb', color: '#B35C6E', accent: '#E8B8A2' },
  tomato: { shape: 'round', color: '#D63226', accent: '#4C7A34' },
  brinjal: { shape: 'elongated', color: '#5A2D6E', accent: '#4D7336' },
  okra: { shape: 'elongated', color: '#4E8235', accent: '#2F5220' },
  'ivy-gourd': { shape: 'elongated', color: '#5C913B', accent: '#B8D49B' },
  potato: { shape: 'round', color: '#C2955A', accent: '#8F6838' },
  'ridge-gourd': { shape: 'elongated', color: '#547D32', accent: '#365220' },
  'bottle-gourd': { shape: 'elongated', color: '#9FC26E', accent: '#6B8F41' },
  carrot: { shape: 'elongated', color: '#E66A25', accent: '#4E7D34' },
  drumstick: { shape: 'elongated', color: '#4A7534', accent: '#2B4A1E' },
  'green-chilli': { shape: 'elongated', color: '#3E822B', accent: '#265419' },
  lemon: { shape: 'round', color: '#F4C92E', accent: '#D1A40E' },

  // Greens & Herbs
  'curry-leaves': { shape: 'leaves', color: '#2F6E31', accent: '#528E45' },
  'coriander-leaves': { shape: 'leaves', color: '#3C8736', accent: '#6CAE57' },
  'mint-leaves': { shape: 'leaves', color: '#3A9460', accent: '#71BC8A' },
  spinach: { shape: 'leaves', color: '#2A692C', accent: '#4B8E44' },
  gongura: { shape: 'leaves', color: '#566E2E', accent: '#8F3F38' },

  // Proteins
  egg: { shape: 'eggTray', color: '#F8EFE0', accent: '#D9C3A3' },
  chicken: { shape: 'tray', color: '#E8B6A8', accent: '#FFF6E5' },
  mutton: { shape: 'tray', color: '#A33E38', accent: '#FFF6E5' },
  fish: { shape: 'tray', color: '#B7CBD6', accent: '#FFF6E5' },
  prawns: { shape: 'tray', color: '#E88C75', accent: '#FFF6E5' },

  // Dals & Grains
  rice: { shape: 'packet', color: '#F2E7D0', accent: '#C62828' },
  'basmati-rice': { shape: 'packet', color: '#FAF2E1', accent: '#F2A900' },
  'toor-dal': { shape: 'jar', color: '#E6A825', accent: '#2B1A12' },
  'green-gram': { shape: 'jar', color: '#5B7D3B', accent: '#2B1A12' },
  'chana-dal': { shape: 'jar', color: '#DBA42E', accent: '#2B1A12' },
  'urad-dal': { shape: 'jar', color: '#EDE6D8', accent: '#2B1A12' },
  semolina: { shape: 'packet', color: '#F0D59E', accent: '#2B1A12' },

  // Spices & Aromatics
  garlic: { shape: 'bulb', color: '#EFE5D5', accent: '#C9B8A3' },
  ginger: { shape: 'round', color: '#B98C52', accent: '#8C6634' },
  'ginger-garlic-paste': { shape: 'jar', color: '#DCC293', accent: '#C62828' },
  'mustard-seeds': { shape: 'jar', color: '#4A2C20', accent: '#F2A900' },
  'cumin-seeds': { shape: 'jar', color: '#7D5C38', accent: '#F2A900' },
  'fenugreek-seeds': { shape: 'jar', color: '#C9963A', accent: '#2B1A12' },
  'coriander-seeds': { shape: 'jar', color: '#A8824C', accent: '#2B1A12' },
  'coriander-powder': { shape: 'jar', color: '#A8874A', accent: '#C62828' },
  'black-pepper': { shape: 'jar', color: '#2F2623', accent: '#F2A900' },
  'garam-masala': { shape: 'jar', color: '#6E3C23', accent: '#F2A900' },
  'whole-spices': { shape: 'bowl', color: '#5E3824', accent: '#C62828' },
  'red-chilli': { shape: 'bowl', color: '#B5221E', accent: '#2B1A12' },
  asafoetida: { shape: 'jar', color: '#E8CFA0', accent: '#C62828' },
  'sesame-seeds': { shape: 'jar', color: '#EAE0C8', accent: '#2B1A12' },
  peanuts: { shape: 'bowl', color: '#C99A63', accent: '#8C5B32' },
  cashews: { shape: 'bowl', color: '#F0DEC0', accent: '#C99A63' },
  coconut: { shape: 'bowl', color: '#FBF7F0', accent: '#6B4226' },

  // Dairy & Pantry
  tamarind: { shape: 'bowl', color: '#5E321C', accent: '#2B1A12' },
  jaggery: { shape: 'round', color: '#9C5926', accent: '#5E321C' },
  yogurt: { shape: 'carton', color: '#FAF6EE', accent: '#C62828' },
  milk: { shape: 'carton', color: '#FFFBF2', accent: '#F2A900' },
  ghee: { shape: 'jar', color: '#F2C144', accent: '#C62828' },
};

export const DEFAULT_VISUAL: IngredientVisual = {
  shape: 'jar',
  color: '#E6B84C',
  accent: '#2B1A12',
};
