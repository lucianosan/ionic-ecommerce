/**
 * Representa um produto disponível na loja.
 */
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPrice?: number;
  images: string[];
  category: string;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
}

/**
 * Representa um item adicionado ao carrinho de compras.
 */
export interface CartItem {
  product: Product;
  quantity: number;
  variant?: string;
}

/**
 * Representa um usuário do sistema.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  addresses: Address[];
}

/**
 * Representa um endereço de entrega.
 */
export interface Address {
  id: string;
  street: string;
  number: string;
  city: string;
  zipCode: string;
  isDefault: boolean;
}

/**
 * Item individual dentro de uma requisição de checkout.
 */
export interface CheckoutItem {
  productId: string;
  quantity: number;
}

/**
 * Estrutura da requisição enviada ao backend para processar uma compra.
 */
export interface CheckoutRequest {
  items: CheckoutItem[];
  paymentMethod: string;
}

/**
 * Resposta contendo os detalhes do pagamento processado.
 */
export interface Payment {
  id?: string;
  amount: number;
  currency: string;
  method: string;
  status: string;
  transactionId?: string;
  createdAt?: string;
}
