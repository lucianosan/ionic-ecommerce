import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
/**
 * Componente Raiz da Aplicação.
 * Estrutura base que contém o IonApp e o Outlet de Roteamento.
 */
export class AppComponent {
  constructor() {}
}
