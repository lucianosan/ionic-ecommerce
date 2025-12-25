import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Product } from '../../../models/interfaces';
import { addIcons } from 'ionicons';
import { cartOutline, heartOutline } from 'ionicons/icons';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <div class="product-card" (click)="click.emit(product)">
      <div class="image-wrapper">
        <img [src]="product.images[0]" [alt]="product.name" loading="lazy" />
        
        <!-- Selos -->
        <div class="badges">
          <span *ngIf="product.discountPrice" class="badge discount">
            -{{ calculateDiscount(product.price, product.discountPrice) }}%
          </span>
          <span *ngIf="isNew(product)" class="badge new">Novo</span>
        </div>

        <!-- Botões de Ação (Hover/Overlay) -->
        <div class="card-actions">
          <button class="icon-btn" (click)="$event.stopPropagation(); addToWishlist()">
            <ion-icon name="heart-outline"></ion-icon>
          </button>
        </div>
      </div>
      
      <div class="content">
        <div class="category">{{ product.category }}</div>
        <h3 class="title" [title]="product.name">{{ product.name }}</h3>
        
        <div class="footer">
          <div class="price-block">
            <span class="current-price">
              {{ (product.discountPrice || product.price) | currency:'BRL' }}
            </span>
            <span *ngIf="product.discountPrice" class="old-price">
              {{ product.price | currency:'BRL' }}
            </span>
          </div>
          
          <button class="add-btn" (click)="$event.stopPropagation(); addToCart()">
            <ion-icon name="cart-outline"></ion-icon>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }

    .product-card {
      background: var(--ion-card-background, #fff);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      height: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
      cursor: pointer;

      &:active {
        transform: scale(0.98);
      }
    }

    .image-wrapper {
      position: relative;
      padding-top: 100%; /* 1:1 Aspect Ratio */
      background: #f3f4f6;
      overflow: hidden;

      img {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }
    }

    .badges {
      position: absolute;
      top: 12px;
      left: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      z-index: 10;
    }

    .badge {
      padding: 4px 8px;
      border-radius: 6px;
      font-size: 0.75rem;
      font-weight: 700;
      line-height: 1;
      text-transform: uppercase;
      letter-spacing: 0.05em;

      &.discount {
        background: var(--ion-color-danger);
        color: white;
      }

      &.new {
        background: var(--ion-color-primary);
        color: white;
      }
    }

    .card-actions {
      position: absolute;
      top: 12px;
      right: 12px;
      z-index: 10;
    }

    .icon-btn {
      background: rgba(255, 255, 255, 0.9);
      border: none;
      border-radius: 50%;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--ion-color-medium);
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      transition: all 0.2s;

      &:hover {
        color: var(--ion-color-danger);
        transform: scale(1.1);
      }

      ion-icon {
        font-size: 1.2rem;
      }
    }

    .content {
      padding: 16px;
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .category {
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--ion-color-medium);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 4px;
    }

    .title {
      font-size: 1rem;
      font-weight: 600;
      color: var(--ion-text-color);
      margin: 0 0 12px;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      flex: 1;
    }

    .footer {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      margin-top: auto;
    }

    .price-block {
      display: flex;
      flex-direction: column;
    }

    .current-price {
      font-size: 1.125rem;
      font-weight: 800;
      color: var(--ion-text-color);
    }

    .old-price {
      font-size: 0.8rem;
      color: var(--ion-color-medium);
      text-decoration: line-through;
    }

    .add-btn {
      background: var(--ion-color-primary);
      color: white;
      border: none;
      border-radius: 12px;
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.2s;

      &:active {
        background: var(--ion-color-primary-shade);
      }

      ion-icon {
        font-size: 1.25rem;
      }
    }
  `]
})
/**
 * Componente Card de Produto.
 * Exibe as informações resumidas de um produto (imagem, preço, nome) em formato de card.
 * Gerencia eventos de clique no card e botões de ação (adicionar ao carrinho/favoritos).
 */
export class ProductCardComponent {
  /** Objeto contendo os dados do produto a ser exibido */
  @Input() product!: Product;
  
  /** Evento emitido ao clicar no card */
  @Output() click = new EventEmitter<Product>();

  constructor() {
    addIcons({ cartOutline, heartOutline });
  }

  /**
   * Adiciona o produto ao carrinho.
   * Interrompe a propagação do evento de clique do card.
   */
  addToCart() {
    console.log('Adicionar ao carrinho:', this.product.name);
    // Implementar lógica real
  }

  /**
   * Adiciona o produto à lista de desejos.
   * Interrompe a propagação do evento de clique do card.
   */
  addToWishlist() {
    console.log('Adicionar aos favoritos:', this.product.name);
  }

  /**
   * Calcula a porcentagem de desconto.
   * @param original Preço original
   * @param discounted Preço com desconto
   * @returns A porcentagem de desconto arredondada
   */
  calculateDiscount(original: number, discounted: number): number {
    if (!original || !discounted) return 0;
    return Math.round(((original - discounted) / original) * 100);
  }

  /**
   * Verifica se o produto é considerado novo (ex: adicionado recentemente).
   * @param product O produto a ser verificado
   * @returns Verdadeiro se for novo
   */
  isNew(product: Product): boolean {
    // Lógica simulada: produtos com ID par são "novos"
    return parseInt(product.id) % 2 === 0;
  }
}
