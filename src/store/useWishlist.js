import { create } from 'zustand';

const WISHLIST_STORAGE_KEY = 'stitchly_wishlist';

const INITIAL_WISHLIST = [
  {
    id: 'wish-1',
    title: 'Dusty Rose Zardozi Kalidar',
    design: {
      type: 'lehenga',
      colour: '#D9718A',
      colorName: 'Dusty Rose Gold',
      fabric: 'silk',
      neckline: 'sweetheart',
      sleeve: 'elbow',
      embroidery: 'heavy-zari',
      dupatta: true
    },
    price: 19500,
    savedAt: '2 days ago'
  },
  {
    id: 'wish-2',
    title: 'Emerald Peacock Aari Blouse',
    design: {
      type: 'blouse',
      colour: '#1C5B42',
      colorName: 'Forest Emerald',
      fabric: 'silk',
      neckline: 'boat',
      sleeve: 'elbow',
      embroidery: 'aari-work',
      dupatta: false
    },
    price: 4800,
    savedAt: 'Last week'
  }
];

export const useWishlist = create((set, get) => ({
  items: (() => {
    try {
      const data = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return data ? JSON.parse(data) : INITIAL_WISHLIST;
    } catch {
      return INITIAL_WISHLIST;
    }
  })(),

  addToWishlist: (designItem) => {
    const { items } = get();
    const existing = items.find((i) => i.id === designItem.id);
    if (existing) return;

    const updated = [
      {
        id: designItem.id || `wish-${Date.now()}`,
        title: designItem.title || 'Custom Atelier Ensemble',
        design: designItem.design || designItem,
        price: designItem.price || 18500,
        savedAt: 'Just now'
      },
      ...items
    ];
    set({ items: updated });
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(updated));
  },

  removeFromWishlist: (id) => {
    const updated = get().items.filter((i) => i.id !== id);
    set({ items: updated });
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(updated));
  },

  isWishlisted: (id) => {
    return get().items.some((i) => i.id === id);
  }
}));
