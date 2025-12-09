import { MenuItem } from './types';

export const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin@123'
};

// Realistic placeholder images from Unsplash for food
export const INITIAL_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'Mutton Naati Biryani',
    description: 'Our signature dish. Tender mutton pieces cooked with jeera samba rice and secret Naati spices.',
    price: 350,
    imageUrl: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1000&auto=format&fit=crop',
    category: 'Biryani'
  },
  {
    id: '2',
    name: 'Chicken Ghee Roast',
    description: 'Mangalorean style spicy chicken roasted in pure ghee with aromatic spices.',
    price: 280,
    imageUrl: 'https://images.unsplash.com/photo-1606471191009-63994c53433b?q=80&w=1000&auto=format&fit=crop',
    category: 'Starter'
  },
  {
    id: '3',
    name: 'Tandoori Chicken Full',
    description: 'Whole chicken marinated in yogurt and spices, roasted to perfection in a clay oven.',
    price: 450,
    imageUrl: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?q=80&w=1000&auto=format&fit=crop',
    category: 'Main Course'
  },
  {
    id: '4',
    name: 'Mutton Chops',
    description: 'Juicy mutton ribs cooked in a rich, spicy green gravy.',
    price: 320,
    imageUrl: 'https://images.unsplash.com/photo-1545247181-516773cae754?q=80&w=1000&auto=format&fit=crop',
    category: 'Starter'
  },
  {
    id: '5',
    name: 'Naati Koli Curry',
    description: 'Traditional country chicken curry, best enjoyed with Ragi Mudde.',
    price: 290,
    imageUrl: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=1000&auto=format&fit=crop',
    category: 'Main Course'
  },
  {
    id: '6',
    name: 'Masala Chaas',
    description: 'Spiced buttermilk with coriander, ginger, and green chilies.',
    price: 60,
    imageUrl: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=1000&auto=format&fit=crop',
    category: 'Beverage'
  }
];
