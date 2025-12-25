import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { 
  bagHandleOutline, 
  locationOutline, 
  cardOutline, 
  settingsOutline, 
  camera, 
  heartOutline, 
  logOutOutline 
} from 'ionicons/icons';

@Component({
  selector: 'app-profile',
  template: `
    <ion-content [fullscreen]="true">
      <div class="profile-header">
        <div class="header-content ion-padding">
          <div class="avatar-container">
            <div class="avatar">
              <img src="https://i.pravatar.cc/150?img=3" alt="Avatar" />
            </div>
            <div class="edit-badge">
              <ion-icon name="camera"></ion-icon>
            </div>
          </div>
          <h2>Luciano Santos</h2>
          <p class="email">luciano@email.com</p>
          <div class="stats-row">
            <div class="stat-item">
              <span class="value">12</span>
              <span class="label">Pedidos</span>
            </div>
            <div class="divider"></div>
            <div class="stat-item">
              <span class="value">5</span>
              <span class="label">Favoritos</span>
            </div>
            <div class="divider"></div>
            <div class="stat-item">
              <span class="value">3</span>
              <span class="label">Endereços</span>
            </div>
          </div>
        </div>
      </div>

      <div class="menu-container ion-padding">
        <h3 class="section-title">Minha Conta</h3>
        <div class="menu-card">
          <ion-item button detail lines="full" class="menu-item">
            <div class="icon-box" slot="start" style="--bg: #e0e7ff; --color: #4f46e5;">
              <ion-icon name="bag-handle-outline"></ion-icon>
            </div>
            <ion-label>
              <h3>Meus Pedidos</h3>
              <p>Acompanhe suas compras</p>
            </ion-label>
          </ion-item>
          <ion-item button detail lines="none" class="menu-item">
            <div class="icon-box" slot="start" style="--bg: #fce7f3; --color: #db2777;">
              <ion-icon name="heart-outline"></ion-icon>
            </div>
            <ion-label>
              <h3>Favoritos</h3>
              <p>Produtos que você ama</p>
            </ion-label>
          </ion-item>
        </div>

        <h3 class="section-title">Configurações</h3>
        <div class="menu-card">
          <ion-item button detail lines="full" class="menu-item">
            <div class="icon-box" slot="start" style="--bg: #dcfce7; --color: #16a34a;">
              <ion-icon name="location-outline"></ion-icon>
            </div>
            <ion-label>Endereços</ion-label>
          </ion-item>
          <ion-item button detail lines="full" class="menu-item">
            <div class="icon-box" slot="start" style="--bg: #ffedd5; --color: #ea580c;">
              <ion-icon name="card-outline"></ion-icon>
            </div>
            <ion-label>Pagamento</ion-label>
          </ion-item>
          <ion-item button detail lines="none" class="menu-item">
            <div class="icon-box" slot="start" style="--bg: #f3f4f6; --color: #4b5563;">
              <ion-icon name="settings-outline"></ion-icon>
            </div>
            <ion-label>Preferências</ion-label>
          </ion-item>
        </div>
        
        <ion-button expand="block" class="logout-btn" fill="outline" color="danger">
          <ion-icon name="log-out-outline" slot="start"></ion-icon>
          Sair da Conta
        </ion-button>
        
        <p class="version-text">Versão 1.0.0</p>
      </div>
    </ion-content>
  `,
  styles: [`
    .profile-header {
      background: linear-gradient(135deg, var(--ion-color-primary), var(--ion-color-tertiary));
      padding-top: 60px;
      padding-bottom: 30px;
      border-radius: 0 0 32px 32px;
      color: white;
      box-shadow: 0 10px 30px -10px rgba(var(--ion-color-primary-rgb), 0.4);
      
      .header-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
      }

      .avatar-container {
        position: relative;
        margin-bottom: 16px;
        
        .avatar {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          border: 4px solid rgba(255,255,255,0.3);
          overflow: hidden;
          background: white;
          
          img {
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
        
        .edit-badge {
          position: absolute;
          bottom: 0;
          right: 0;
          background: var(--ion-color-secondary);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 3px solid white;
          color: white;
          font-size: 14px;
        }
      }

      h2 {
        font-size: 1.5rem;
        font-weight: 700;
        margin: 0 0 4px;
      }

      .email {
        font-size: 0.9rem;
        opacity: 0.9;
        margin: 0 0 24px;
      }

      .stats-row {
        display: flex;
        align-items: center;
        background: rgba(255,255,255,0.15);
        backdrop-filter: blur(10px);
        padding: 12px 24px;
        border-radius: 16px;
        gap: 16px;
        border: 1px solid rgba(255,255,255,0.1);

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          
          .value {
            font-size: 1.25rem;
            font-weight: 700;
          }
          
          .label {
            font-size: 0.7rem;
            opacity: 0.8;
            text-transform: uppercase;
            letter-spacing: 0.05em;
          }
        }

        .divider {
          width: 1px;
          height: 24px;
          background: rgba(255,255,255,0.3);
        }
      }
    }

    .section-title {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--ion-color-medium);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 24px 0 12px 4px;
    }

    .menu-card {
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 4px 16px rgba(0,0,0,0.04);
      border: 1px solid rgba(0,0,0,0.02);
    }

    .menu-item {
      --padding-start: 16px;
      --inner-padding-end: 16px;
      --background: transparent;
      
      .icon-box {
        width: 36px;
        height: 36px;
        border-radius: 10px;
        background: var(--bg);
        color: var(--color);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        margin-right: 16px;
      }

      ion-label {
        h3 {
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--ion-text-color);
        }
        p {
          font-size: 0.8rem;
          color: var(--ion-color-medium);
        }
      }
    }

    .logout-btn {
      margin-top: 32px;
      --border-radius: 12px;
      font-weight: 600;
      height: 48px;
    }

    .version-text {
      text-align: center;
      color: var(--ion-color-medium);
      font-size: 0.8rem;
      margin-top: 16px;
      opacity: 0.7;
    }
  `],
  standalone: true,
  imports: [IonicModule, CommonModule]`]
})
/**
 * Página de Perfil do Usuário.
 * Exibe informações da conta, estatísticas, e menu de configurações.
 */
export class ProfilePage {
  constructor() {
    addIcons({ 
      bagHandleOutline, 
      locationOutline, 
      cardOutline, 
      settingsOutline, 
      camera, 
      heartOutline, 
      logOutOutline 
    });
  }
}
