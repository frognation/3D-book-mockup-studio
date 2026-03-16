
export type BookType = 'hardcover' | 'softcover';

export interface BookConfig {
  width: number;
  height: number;
  thickness: number;
  frontCover: string | null;
  spine: string | null;
  backCover: string | null;
  autoRotate: boolean;
  rotationSpeed: number;
  // New properties
  bookType: BookType;
  roughness: number;
  metalness: number;
  lightIntensity: number;
  lightColor: string;
  ambientIntensity: number;
}

export const INITIAL_BOOK_CONFIG: BookConfig = {
  width: 1.4,
  height: 2.1,
  thickness: 0.3,
  frontCover: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=1000', // Majestic cat
  spine: 'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=200', // Warm texture for spine
  backCover: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=1000', // Cat tail/minimalist
  autoRotate: true,
  rotationSpeed: 0.5,
  bookType: 'hardcover',
  roughness: 0.2,
  metalness: 0.05,
  lightIntensity: 2.0,
  lightColor: '#fff4e0', // Warm light
  ambientIntensity: 0.6,
};
