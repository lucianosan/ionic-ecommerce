import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/interfaces';

/**
 * Serviço de gerenciamento do Carrinho de Compras.
 * Utiliza Signals do Angular para garantir reatividade e performance.
 */
@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Signal privado para armazenar o estado dos itens
  private itemsSignal = signal<CartItem[]>([]);
  
  /** Lista de itens no carrinho (apenas leitura) */
  readonly items = this.itemsSignal.asReadonly();
  
  /** Quantidade total de itens no carrinho */
  readonly count = computed(() => 
    this.itemsSignal().reduce((acc, item) => acc + item.quantity, 0)
  );
  
  /** Valor total da compra, considerando descontos se houver */
  readonly total = computed(() => 
    this.itemsSignal().reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      return acc + (price * item.quantity);
    }, 0)
  );

  /**
   * Adiciona um produto ao carrinho.
   * Se o produto já existir (mesmo ID e variante), incrementa a quantidade.
   * @param product O produto a ser adicionado.
   * @param quantity Quantidade a adicionar (padrão: 1).
   * @param variant Variante opcional do produto (ex: tamanho, cor).
   */
  addItem(product: Product, quantity = 1, variant?: string) {
    this.itemsSignal.update(items => {
      const existing = items.find(i => i.product.id === product.id && i.variant === variant);
      
      if (existing) {
        return items.map(i => 
          (i.product.id === product.id && i.variant === variant)
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      
      return [...items, { product, quantity, variant }];
    });
  }

  /**
   * Remove um item do carrinho.
   * @param productId ID do produto a remover.
   * @param variant Variante do produto (opcional).
   */
  removeItem(productId: string, variant?: string) {
    this.itemsSignal.update(items => 
      items.filter(i => !(i.product.id === productId && i.variant === variant))
    );
  }

  /**
   * Atualiza a quantidade de um item específico.
   * Se a quantidade for 0 ou menor, o item é removido.
   * @param productId ID do produto.
   * @param quantity Nova quantidade.
   * @param variant Variante do produto (opcional).
   */
  updateQuantity(productId: string, quantity: number, variant?: string) {
    if (quantity <= 0) {
      this.removeItem(productId, variant);
      return;
    }

    this.itemsSignal.update(items => 
      items.map(i => 
        (i.product.id === productId && i.variant === variant)
          ? { ...i, quantity }
          : i
      )
    );
  }

  /**
   * Limpa todos os itens do carrinho.
   */
  clear() {
    this.itemsSignal.set([]);
  }
}
