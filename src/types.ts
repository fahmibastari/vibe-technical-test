export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  emoji: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
