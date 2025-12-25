import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-custom-header',
  standalone: true,
  imports: [CommonModule, IonicModule],
  template: `
    <ion-header class="ion-no-border">
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-back-button *ngIf="backButton" defaultHref="/"></ion-back-button>
          <ion-menu-button *ngIf="!backButton"></ion-menu-button>
        </ion-buttons>
        
        <ion-title>{{ title }}</ion-title>
        
        <ion-buttons slot="end">
          <ng-content select="[slot=end]"></ng-content>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
  `,
  styles: [`
    ion-toolbar {
      --background: #ffffff;
      --color: #111827;
      --border-color: #f3f4f6;
      border-bottom: 1px solid var(--border-color);
    }
    
    ion-title {
      font-weight: 600;
      font-size: 1.1rem;
    }
  `]
})
/**
 * Componente de cabeçalho personalizado reutilizável.
 * Suporta botão de voltar, título configurável e conteúdo customizado no slot final.
 */
export class CustomHeaderComponent {
  /** Título exibido no cabeçalho */
  @Input() title = 'LojaIonic';
  
  /** Define se o botão de voltar deve ser exibido */
  @Input() backButton = false;
}
