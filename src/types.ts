export interface ColorOption {
  name: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  enName: string;
  description: string;
  price: number; // in Tomans (e.g. 1,450,000)
  discountPrice?: number;
  category: 'men' | 'women' | 'kids' | 'accessories';
  images: string[];
  views360?: string[]; // 4 frames to simulate a 360 viewer when sliding or dragging
  sizes: string[];
  colors: ColorOption[];
  rating: number;
  tag?: 'جدید' | 'ویژه' | 'پرفروش' | 'حراج';
  inStock: boolean;
  designerNotes?: string;
  material?: string;
}

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: ColorOption;
  quantity: number;
}

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  bannerImage: string;
}
