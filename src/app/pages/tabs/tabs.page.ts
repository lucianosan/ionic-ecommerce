import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/cart.service';
import { addIcons } from 'ionicons';
import { 
  homeOutline, 
  searchOutline, 
  cartOutline, 
  personOutline,
  timeOutline,
  trashOutline,
  bagHandleOutline,
  locationOutline,
  cardOutline,
  settingsOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
/**
 * Página principal que contém a estrutura de abas (Tabs).
 * Responsável por inicializar ícones e injetar serviços globais necessários.
 */
export class TabsPage {
  public environmentInjector = inject(EnvironmentInjector);
  public cartService = inject(CartService);

  constructor() {
    addIcons({ 
      homeOutline, 
      searchOutline, 
      cartOutline, 
      personOutline,
      timeOutline,
      trashOutline,
      bagHandleOutline,
      locationOutline,
      cardOutline,
      settingsOutline
    });
  }
}
