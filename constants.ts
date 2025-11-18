import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Sedona Sunset Sherpa Jacket',
    price: 89.00,
    category: 'Jackets',
    image: 'https://picsum.photos/seed/sedona/500/600',
    description: 'Ultra-soft sherpa fleece with a vintage-inspired sunset pattern. Perfect for chilly desert nights.',
    tags: ['warm', 'cozy', 'patterned', 'winter', 'casual']
  },
  {
    id: 'p2',
    name: 'Willow Knit Cardigan',
    price: 65.00,
    category: 'Sweaters',
    image: 'https://picsum.photos/seed/willow/500/600',
    description: 'An oversized, chunky knit cardigan in a soft sage green. Features wooden buttons and deep pockets.',
    tags: ['oversized', 'layering', 'green', 'fall', 'comfortable']
  },
  {
    id: 'p3',
    name: 'Boho Patchwork Kimono',
    price: 54.00,
    category: 'Kimonos',
    image: 'https://picsum.photos/seed/kimono/500/600',
    description: 'Lightweight and flowy with a mix of floral and geometric prints. Adds a pop of color to any outfit.',
    tags: ['lightweight', 'colorful', 'artistic', 'summer', 'festival']
  },
  {
    id: 'p4',
    name: 'Fireside Flannel Shacket',
    price: 72.00,
    category: 'Jackets',
    image: 'https://picsum.photos/seed/flannel/500/600',
    description: 'The perfect blend of a shirt and a jacket. Brushed cotton flannel in warm autumn tones.',
    tags: ['casual', 'plaid', 'autumn', 'versatile', 'warm']
  },
  {
    id: 'p5',
    name: 'Luna Moth Embroidered Pullover',
    price: 78.00,
    category: 'Sweaters',
    image: 'https://picsum.photos/seed/luna/500/600',
    description: 'Soft cotton blend pullover featuring delicate luna moth embroidery and moon phases.',
    tags: ['embroidered', 'mystical', 'cotton', 'unique', 'black']
  },
  {
    id: 'p6',
    name: 'Canyon Corduroy Jacket',
    price: 95.00,
    category: 'Jackets',
    image: 'https://picsum.photos/seed/canyon/500/600',
    description: 'Vintage-wash corduroy jacket with a sherpa collar. Durable, stylish, and timeless.',
    tags: ['vintage', 'durable', 'western', 'brown', 'classic']
  },
  {
    id: 'p7',
    name: 'Dreamer Tie-Dye Hoodie',
    price: 58.00,
    category: 'Sweaters',
    image: 'https://picsum.photos/seed/dreamer/500/600',
    description: 'Hand-dyed hoodie in pastel sky colors. "Dreamer" printed in script on the sleeve.',
    tags: ['casual', 'loungewear', 'pastel', 'tie-dye', 'soft']
  },
  {
    id: 'p8',
    name: 'Wildflower Cropped Knit',
    price: 48.00,
    category: 'Sweaters',
    image: 'https://picsum.photos/seed/wildflower/500/600',
    description: 'Cropped silhouette with knitted flower details. Pairs perfectly with high-waisted skirts.',
    tags: ['cropped', 'feminine', 'floral', 'spring', 'cute']
  }
];

export const CATEGORIES = ['All', 'Sweaters', 'Jackets', 'Kimonos'];
