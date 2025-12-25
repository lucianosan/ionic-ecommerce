import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CustomHeaderComponent } from '../../shared/components/custom-header/custom-header.component';

@Component({
  selector: 'app-search',
  template: `
    <app-custom-header title="Buscar"></app-custom-header>
    <ion-content [fullscreen]="true">
      <div class="ion-padding">
        <ion-searchbar placeholder="O que você procura?"></ion-searchbar>
        
        <div class="recent-searches ion-padding-top">
          <ion-note>Buscas recentes</ion-note>
          <ion-list lines="none">
            <ion-item button>
              <ion-icon name="time-outline" slot="start"></ion-icon>
              <ion-label>iPhone 15</ion-label>
            </ion-item>
            <ion-item button>
              <ion-icon name="time-outline" slot="start"></ion-icon>
              <ion-label>Tênis Nike</ion-label>
            </ion-item>
          </ion-list>
        </div>
      </div>
    </ion-content>
  `,
  standalone: true,
  imports: [IonicModule, CommonModule, CustomHeaderComponent]
})
/**
 * Página de Busca.
 * Permite ao usuário pesquisar produtos e visualizar buscas recentes.
 */
export class SearchPage {}
