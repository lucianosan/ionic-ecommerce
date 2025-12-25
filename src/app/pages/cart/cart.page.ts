import { Component, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CustomHeaderComponent } from '../../shared/components/custom-header/custom-header.component';
import { CartService } from '../../core/cart.service';
import { RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { cartOutline, trashOutline, arrowForward } from 'ionicons/icons';

@Component({
  selector: 'app-cart',
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-title>Carrinho</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding-bottom">
      
      @if (cartService.count() === 0) {
        <div class="empty-state">
          <div class="icon-circle">
            <ion-icon name="cart-outline"></ion-icon>
          </div>
          <h3>Seu carrinho está vazio</h3>
          <p>Explore nossos produtos e encontre o que você ama.</p>
          <ion-button routerLink="/tabs/home" mode="ios" class="shop-btn">
            Começar a Comprar
          </ion-button>
        </div>
      } @else {
        <div class="cart-items ion-padding">
          @for (item of cartService.items(); track item.product.id) {
            <div class="cart-card">
              <div class="card-image">
                <img [src]="item.product.images[0]" />
              </div>
              
              <div class="card-content">
                <div class="top-row">
                  <h4>{{ item.product.name }}</h4>
                  <ion-button fill="clear" color="medium" class="remove-btn" (click)="cartService.removeItem(item.product.id)">
                    <ion-icon name="trash-outline" slot="icon-only"></ion-icon>
                  </ion-button>
                </div>
                
                <p class="category">{{ item.product.category }}</p>
                
                <div class="bottom-row">
                  <div class="quantity-badge">
                    Qtd: {{ item.quantity }}
                  </div>
                  <span class="price">{{ (item.product.discountPrice || item.product.price) | currency:'BRL' }}</span>
                </div>
              </div>
            </div>
          }
        </div>
      }

    </ion-content>
    
    @if (cartService.count() > 0) {
      <ion-footer class="ion-no-border">
        <div class="footer-container ion-padding">
          <div class="summary-row">
            <span class="label">Subtotal</span>
            <span class="value">{{ cartService.total() | currency:'BRL' }}</span>
          </div>
          <div class="summary-row total">
            <span class="label">Total</span>
            <span class="value">{{ cartService.total() | currency:'BRL' }}</span>
          </div>
          
          <ion-button expand="block" class="checkout-btn" routerLink="/checkout">
            Finalizar Compra
            <ion-icon name="arrow-forward" slot="end"></ion-icon>
          </ion-button>
        </div>
      </ion-footer>
    }
  `,
  styles: [`
    ion-toolbar {
      --background: var(--ion-background-color);
      --min-height: 60px;
      
      ion-title {
        font-weight: 700;
        font-size: 1.25rem;
      }
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 80%;
      padding: 32px;
      text-align: center;
      
      .icon-circle {
        width: 80px;
        height: 80px;
        background: var(--ion-color-light);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 24px;
        
        ion-icon {
          font-size: 2.5rem;
          color: var(--ion-color-medium);
        }
      }

      h3 {
        font-size: 1.5rem;
        font-weight: 700;
        margin-bottom: 8px;
        color: var(--ion-text-color);
      }

      p {
        color: var(--ion-color-medium);
        margin-bottom: 32px;
        max-width: 240px;
        line-height: 1.5;
      }

      .shop-btn {
        --border-radius: 99px;
        --padding-start: 32px;
        --padding-end: 32px;
        font-weight: 600;
      }
    }

    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .cart-card {
      background: white;
      border-radius: 16px;
      padding: 12px;
      display: flex;
      gap: 16px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.04);
      border: 1px solid rgba(0,0,0,0.02);
      
      .card-image {
        width: 80px;
        height: 80px;
        background: #f9fafb;
        border-radius: 12px;
        overflow: hidden;
        flex-shrink: 0;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .card-content {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        
        .top-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          
          h4 {
            margin: 0;
            font-size: 0.95rem;
            font-weight: 600;
            color: var(--ion-text-color);
            line-height: 1.3;
            max-width: 85%;
          }
          
          .remove-btn {
            margin: -8px -8px 0 0;
            height: 32px;
            width: 32px;
            --padding-start: 0;
            --padding-end: 0;
          }
        }
        
        .category {
          margin: 4px 0 0;
          font-size: 0.75rem;
          color: var(--ion-color-medium);
        }

        .bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 8px;
          
          .quantity-badge {
            background: var(--ion-color-light);
            padding: 4px 8px;
            border-radius: 6px;
            font-size: 0.75rem;
            font-weight: 600;
            color: var(--ion-color-medium);
          }
          
          .price {
            font-weight: 700;
            color: var(--ion-text-color);
            font-size: 1rem;
          }
        }
      }
    }

    ion-footer {
      background: white;
      box-shadow: 0 -4px 20px rgba(0,0,0,0.05);
      
      .summary-row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 8px;
        font-size: 0.9rem;
        color: var(--ion-color-medium);
        
        &.total {
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px dashed rgba(0,0,0,0.1);
          color: var(--ion-text-color);
          font-weight: 700;
          font-size: 1.1rem;
          margin-bottom: 24px;
        }
      }

      .checkout-btn {
        --border-radius: 12px;
        height: 52px;
        font-size: 1rem;
        font-weight: 700;
        --box-shadow: 0 4px 12px rgba(var(--ion-color-primary-rgb), 0.3);
      }
    }
  `],
  standalone: true,
  imports: [IonicModule, CommonModule, RouterModule]
})
/**
 * Página do Carrinho de Compras.
 * Lista os itens adicionados, permite remover itens e exibe o total.
 * Oferece acesso à finalização da compra (Checkout).
 */
export class CartPage {
  public cartService = inject(CartService);

  constructor() {
    addIcons({ cartOutline, trashOutline, arrowForward });
  }
}
