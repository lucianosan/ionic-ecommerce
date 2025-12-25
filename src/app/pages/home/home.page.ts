import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product } from '../../models/interfaces';
import { CartService } from '../../core/cart.service';
import { ProductService } from '../../services/product.service';
import { addIcons } from 'ionicons';
import { cart, searchOutline, notificationsOutline, filterOutline } from 'ionicons/icons';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, IonicModule, ProductCardComponent],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar class="home-toolbar">
        <ion-title class="brand-title">
          Loja<span class="highlight">Ionic</span>
        </ion-title>
        <ion-buttons slot="end">
          <ion-button class="notification-btn">
            <ion-icon name="notifications-outline"></ion-icon>
            <span class="badge-dot"></span>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
      
      <ion-toolbar class="search-toolbar">
        <div class="search-container">
          <ion-icon name="search-outline"></ion-icon>
          <input type="text" placeholder="O que você procura hoje?" />
          <button class="filter-btn">
            <ion-icon name="filter-outline"></ion-icon>
          </button>
        </div>
      </ion-toolbar>
    </ion-header>

    <ion-content [fullscreen]="true" class="ion-padding-bottom">
      
      <!-- Banner Principal -->
      <div class="hero-section ion-padding-horizontal">
        <div class="banner">
          <div class="banner-content">
            <span class="promo-tag">Nova Coleção</span>
            <h3>Descubra seu <br>Estilo Único</h3>
            <p>Até 50% OFF em selecionados</p>
            <button class="cta-button">Ver Ofertas</button>
          </div>
          <div class="banner-image">
            <!-- Forma abstrata ou ilustração pode ir aqui -->
          </div>
        </div>
      </div>

      <!-- Categorias -->
      <div class="section ion-margin-top">
        <div class="section-header ion-padding-horizontal">
          <h2>Categorias</h2>
          <button class="see-all">Ver todas</button>
        </div>
        
        <div class="categories-scroll ion-padding-start">
          <button 
            class="category-pill" 
            [class.active]="selectedCategory === 'Todos'" 
            (click)="selectCategory('Todos')">
            Todos
          </button>
          <button 
            class="category-pill" 
            [class.active]="selectedCategory === 'Eletrônicos'" 
            (click)="selectCategory('Eletrônicos')">
            Eletrônicos
          </button>
          <button 
            class="category-pill" 
            [class.active]="selectedCategory === 'Moda'" 
            (click)="selectCategory('Moda')">
            Moda
          </button>
          <button 
            class="category-pill" 
            [class.active]="selectedCategory === 'Casa'" 
            (click)="selectCategory('Casa')">
            Casa
          </button>
           <button 
            class="category-pill" 
            [class.active]="selectedCategory === 'Esportes'" 
            (click)="selectCategory('Esportes')">
            Esportes
          </button>
        </div>
      </div>

      <!-- Produtos em Destaque -->
      <div class="section ion-margin-top">
        <div class="section-header ion-padding-horizontal">
          <h2>Populares</h2>
        </div>

        <div class="products-grid ion-padding-horizontal">
          <div class="grid-item" *ngFor="let product of featuredProducts">
            <app-product-card 
              [product]="product"
              (click)="openProduct(product)"
            ></app-product-card>
          </div>
        </div>
        
        <!-- Estado de Carregamento -->
        <div *ngIf="featuredProducts.length === 0" class="ion-text-center ion-padding">
          <ion-spinner color="primary"></ion-spinner>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    /* Header Styles */
    .home-toolbar {
      --background: var(--ion-background-color);
      padding-top: 8px;
    }

    .brand-title {
      font-weight: 800;
      font-size: 1.5rem;
      letter-spacing: -0.03em;
      color: var(--ion-text-color);
      
      .highlight {
        color: var(--ion-color-primary);
      }
    }

    .notification-btn {
      position: relative;
      --color: var(--ion-text-color);
      
      .badge-dot {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 8px;
        height: 8px;
        background: var(--ion-color-danger);
        border-radius: 50%;
        border: 2px solid var(--ion-background-color);
      }
    }

    .search-toolbar {
      --background: var(--ion-background-color);
      padding: 0 16px 8px;
    }

    .search-container {
      background: white;
      border-radius: 12px;
      padding: 12px 16px;
      display: flex;
      align-items: center;
      gap: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.03);
      border: 1px solid rgba(0,0,0,0.05);

      ion-icon {
        font-size: 1.2rem;
        color: var(--ion-color-medium);
      }

      input {
        border: none;
        background: transparent;
        flex: 1;
        outline: none;
        font-size: 0.95rem;
        color: var(--ion-text-color);
        
        &::placeholder {
          color: var(--ion-color-medium);
        }
      }

      .filter-btn {
        background: var(--ion-color-primary);
        color: white;
        border: none;
        border-radius: 8px;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    /* Hero Banner */
    .hero-section {
      margin-top: 16px;
    }

    .banner {
      background: linear-gradient(135deg, var(--ion-color-primary) 0%, var(--ion-color-tertiary) 100%);
      border-radius: 24px;
      padding: 24px;
      color: white;
      position: relative;
      overflow: hidden;
      min-height: 180px;
      display: flex;
      align-items: center;
      box-shadow: 0 10px 25px -5px rgba(var(--ion-color-primary-rgb), 0.4);
    }

    .banner-content {
      position: relative;
      z-index: 2;
      max-width: 70%;
      
      .promo-tag {
        background: rgba(255,255,255,0.2);
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.75rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        backdrop-filter: blur(4px);
      }

      h3 {
        font-size: 1.75rem;
        font-weight: 800;
        line-height: 1.1;
        margin: 12px 0 8px;
      }

      p {
        font-size: 0.9rem;
        opacity: 0.9;
        margin: 0 0 16px;
      }

      .cta-button {
        background: white;
        color: var(--ion-color-primary);
        border: none;
        padding: 10px 20px;
        border-radius: 12px;
        font-weight: 700;
        font-size: 0.9rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      }
    }

    /* Section Headers */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
      
      h2 {
        font-size: 1.25rem;
        font-weight: 700;
        margin: 0;
        color: var(--ion-text-color);
      }

      .see-all {
        background: transparent;
        border: none;
        color: var(--ion-color-primary);
        font-weight: 600;
        font-size: 0.9rem;
      }
    }

    /* Categories */
    .categories-scroll {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 8px; /* Space for scrollbar if visible or shadow */
      scrollbar-width: none;
      
      &::-webkit-scrollbar {
        display: none;
      }
    }

    .category-pill {
      background: white;
      border: 1px solid rgba(0,0,0,0.05);
      padding: 10px 20px;
      border-radius: 999px;
      color: var(--ion-color-medium);
      font-weight: 600;
      font-size: 0.9rem;
      white-space: nowrap;
      transition: all 0.2s;
      box-shadow: 0 2px 4px rgba(0,0,0,0.02);

      &.active {
        background: var(--ion-color-dark);
        color: white;
        border-color: var(--ion-color-dark);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      }
    }

    /* Grid Layout */
    .products-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      
      @media (min-width: 768px) {
        grid-template-columns: repeat(3, 1fr);
      }
      
      @media (min-width: 1024px) {
        grid-template-columns: repeat(4, 1fr);
      }
    }
  `]
})
/**
 * Página inicial da aplicação.
 * Exibe banners promocionais, categorias e lista de produtos populares.
 */
export class HomePage implements OnInit {
  private router = inject(Router);
  private cartService = inject(CartService);
  private productService = inject(ProductService);
  private toastCtrl = inject(ToastController);

  featuredProducts: Product[] = [];
  selectedCategory = 'Todos';

  constructor() {
    addIcons({ cart, searchOutline, notificationsOutline, filterOutline });
  }

  ngOnInit() {
    this.loadProducts();
  }

  /**
   * Atualiza a categoria selecionada e recarrega os produtos.
   * @param category Nome da nova categoria.
   */
  selectCategory(category: string) {
    this.selectedCategory = category;
    this.loadProducts();
  }

  /**
   * Carrega os produtos da API com base na categoria selecionada.
   */
  loadProducts() {
    const observable = this.selectedCategory === 'Todos' 
      ? this.productService.getProducts()
      : this.productService.getProductsByCategory(this.selectedCategory);

    observable.subscribe({
      next: (products) => {
        this.featuredProducts = products;
      },
      error: (error) => {
        console.error('Erro ao carregar produtos', error);
      }
    });
  }

  /**
   * Navega para a página de detalhes do produto.
   * @param product O produto selecionado.
   */
  openProduct(product: Product) {
    this.router.navigate(['/product', product.id]);
  }
}
