import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../core/cart.service';
import { Product } from '../../models/interfaces';
import { addIcons } from 'ionicons';
import { cart, star, timeOutline, shieldCheckmarkOutline, chevronBack, heartOutline, shareSocialOutline } from 'ionicons/icons';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-button (click)="goBack()">
            <ion-icon name="chevron-back" slot="icon-only"></ion-icon>
          </ion-button>
        </ion-buttons>
        
        <ion-title class="ion-text-center">Detalhes</ion-title>

        <ion-buttons slot="end">
          <ion-button>
            <ion-icon name="heart-outline" slot="icon-only"></ion-icon>
          </ion-button>
          <ion-button>
            <ion-icon name="share-social-outline" slot="icon-only"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" *ngIf="product">
      
      <!-- Galeria de Imagens (Simplificada) -->
      <div class="product-gallery">
        <div class="main-image">
          <img [src]="product?.images?.[0] || 'https://via.placeholder.com/400'" [alt]="product?.name">
        </div>
      </div>

      <div class="product-container ion-padding">
        
        <!-- Cabeçalho -->
        <div class="product-header">
          <div class="category-row">
            <span class="category-badge">{{ product?.category }}</span>
            <div class="rating">
              <ion-icon name="star"></ion-icon>
              <span class="score">{{ product?.rating }}</span>
              <span class="count">({{ product?.reviewsCount }} avaliações)</span>
            </div>
          </div>
          
          <h1 class="product-title">{{ product?.name }}</h1>
        </div>

        <!-- Preço -->
        <div class="price-section">
          <div class="price-row">
            <h2 class="current-price">{{ (product?.discountPrice || product?.price) | currency:'BRL' }}</h2>
            <span class="original-price" *ngIf="product?.discountPrice">
              {{ product?.price | currency:'BRL' }}
            </span>
          </div>
          <span class="discount-pill" *ngIf="product?.discountPrice">
            Economize {{ calculateDiscount(product!.price, product!.discountPrice) }}%
          </span>
        </div>

        <div class="divider"></div>

        <!-- Descrição -->
        <div class="description-section">
          <h3>Descrição</h3>
          <p>{{ product?.description }}</p>
        </div>

        <!-- Características -->
        <div class="features-grid">
          <div class="feature-card">
            <div class="icon-box">
              <ion-icon name="time-outline"></ion-icon>
            </div>
            <div class="feature-text">
              <span class="label">Entrega Rápida</span>
              <span class="value">2-5 dias úteis</span>
            </div>
          </div>
          
          <div class="feature-card">
            <div class="icon-box">
              <ion-icon name="shield-checkmark-outline"></ion-icon>
            </div>
            <div class="feature-text">
              <span class="label">Garantia</span>
              <span class="value">12 meses</span>
            </div>
          </div>
        </div>

      </div>
    </ion-content>

    <ion-footer *ngIf="product" class="ion-no-border">
      <div class="footer-container ion-padding">
        <div class="total-col">
          <span>Total</span>
          <span class="total-price">{{ (product?.discountPrice || product?.price) | currency:'BRL' }}</span>
        </div>
        
        <ion-button class="add-cart-btn" expand="block" (click)="addToCart()">
          Adicionar ao Carrinho
          <ion-icon name="cart" slot="end"></ion-icon>
        </ion-button>
      </div>
    </ion-footer>
  `,
  styles: [`
    ion-toolbar {
      --background: var(--ion-background-color);
      --min-height: 60px;
    }

    .product-gallery {
      background: #f9fafb;
      padding-bottom: 24px;
      border-radius: 0 0 32px 32px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0,0,0,0.04);
      
      .main-image {
        width: 100%;
        height: 320px;
        display: flex;
        align-items: center;
        justify-content: center;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: contain; /* Changed to contain for product clarity */
          mix-blend-mode: multiply; /* Helps if white background images */
        }
      }
    }

    .category-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;

      .category-badge {
        background: rgba(var(--ion-color-primary-rgb), 0.1);
        color: var(--ion-color-primary);
        padding: 6px 12px;
        border-radius: 8px;
        font-size: 0.8rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      .rating {
        display: flex;
        align-items: center;
        gap: 4px;
        
        ion-icon {
          color: var(--ion-color-warning);
        }
        
        .score {
          font-weight: 700;
          color: var(--ion-text-color);
        }
        
        .count {
          color: var(--ion-color-medium);
          font-size: 0.9rem;
        }
      }
    }

    .product-title {
      font-size: 1.75rem;
      font-weight: 800;
      line-height: 1.2;
      color: var(--ion-text-color);
      margin: 0 0 16px;
    }

    .price-section {
      margin-bottom: 24px;

      .price-row {
        display: flex;
        align-items: baseline;
        gap: 12px;
        margin-bottom: 8px;
      }

      .current-price {
        font-size: 2rem;
        font-weight: 800;
        color: var(--ion-text-color);
        margin: 0;
      }

      .original-price {
        font-size: 1.1rem;
        color: var(--ion-color-medium);
        text-decoration: line-through;
      }

      .discount-pill {
        display: inline-block;
        background: var(--ion-color-success);
        color: white;
        padding: 4px 12px;
        border-radius: 6px;
        font-size: 0.85rem;
        font-weight: 600;
      }
    }

    .divider {
      height: 1px;
      background: rgba(0,0,0,0.05);
      margin: 24px 0;
    }

    .description-section {
      margin-bottom: 32px;

      h3 {
        font-size: 1.1rem;
        font-weight: 700;
        margin-bottom: 12px;
      }

      p {
        color: var(--ion-color-medium);
        line-height: 1.6;
        font-size: 0.95rem;
      }
    }

    .features-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 80px; /* Space for footer */
    }

    .feature-card {
      background: white;
      border: 1px solid rgba(0,0,0,0.05);
      padding: 16px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      gap: 12px;

      .icon-box {
        background: var(--ion-color-light);
        width: 40px;
        height: 40px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--ion-color-primary);
        font-size: 1.25rem;
      }

      .feature-text {
        display: flex;
        flex-direction: column;

        .label {
          font-size: 0.75rem;
          color: var(--ion-color-medium);
          margin-bottom: 2px;
        }

        .value {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--ion-text-color);
        }
      }
    }

    ion-footer {
      background: white;
      box-shadow: 0 -4px 20px rgba(0,0,0,0.05);
      
      .footer-container {
        display: flex;
        align-items: center;
        gap: 24px;
      }

      .total-col {
        display: flex;
        flex-direction: column;
        
        span:first-child {
          font-size: 0.85rem;
          color: var(--ion-color-medium);
        }
        
        .total-price {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--ion-text-color);
        }
      }

      .add-cart-btn {
        flex: 1;
        --border-radius: 12px;
        --padding-top: 16px;
        --padding-bottom: 16px;
        height: 52px;
        font-size: 1rem;
        font-weight: 700;
      }
    }
  `]
})
/**
 * Página de detalhes do produto.
 * Exibe informações completas, galeria de imagens e opção de adicionar ao carrinho.
 */
export class ProductDetailsPage implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private navCtrl = inject(NavController);
  private toastCtrl = inject(ToastController);

  product: Product | null = null;

  constructor() {
    addIcons({ cart, star, timeOutline, shieldCheckmarkOutline, chevronBack, heartOutline, shareSocialOutline });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productService.getProductById(id).subscribe(p => this.product = p);
    }
  }

  /**
   * Retorna para a página anterior.
   */
  goBack() {
    this.navCtrl.back();
  }

  /**
   * Calcula a porcentagem de desconto.
   * @param original Preço original.
   * @param discounted Preço com desconto.
   * @returns Porcentagem de desconto arredondada.
   */
  calculateDiscount(original: number, discounted: number): number {
    return Math.round(((original - discounted) / original) * 100);
  }

  /**
   * Adiciona o produto atual ao carrinho de compras e exibe um feedback visual.
   */
  async addToCart() {
    if (!this.product) return;
    
    this.cartService.addItem(this.product);
    
    const toast = await this.toastCtrl.create({
      message: 'Produto adicionado ao carrinho!',
      duration: 2000,
      color: 'success',
      position: 'bottom',
      icon: 'checkmark-circle'
    });
    toast.present();
  }
}
