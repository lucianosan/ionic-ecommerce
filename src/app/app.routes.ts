import { Routes } from '@angular/router';

/**
 * Definição das rotas principais da aplicação.
 * Configura o carregamento preguiçoso (lazy loading) das páginas.
 */
export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./pages/tabs/tabs.routes').then((m) => m.routes),
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout.page').then(m => m.CheckoutPage)
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-details/product-details.page').then(m => m.ProductDetailsPage)
  }
];
