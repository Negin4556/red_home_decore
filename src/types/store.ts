export type CategoryId =
  | 'all'
  | 'ceramics'
  | 'lighting'
  | 'tabletop'
  | 'textiles';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface ProductVariant {
  id: string;
  name: string;
  hex: string;
  ringDark?: boolean;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  availabilityLabel: string;
  inStock: boolean;
  isNew?: boolean;
  image?: string;
  visualType?: 'photo' | 'framed-art';
  description: string;
  dimensions: string;
  material: string;
  weight: string;
  care: string;
  variants: ProductVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  variantName: string;
  variantHex: string;
  quantity: number;
}

export interface CheckoutFormState {
  fullName: string;
  phone: string;
  city: string;
  address: string;
  postalCode: string;
  paymentMethod: 'online' | 'cod';
}

export interface OrderReceipt {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'online' | 'cod';
  items: Array<{
    name: string;
    variantName: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}
