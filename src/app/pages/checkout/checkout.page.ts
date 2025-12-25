import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController, NavController } from '@ionic/angular';
import { CustomHeaderComponent } from '../../shared/components/custom-header/custom-header.component';
import { CartService } from '../../core/cart.service';
import { CheckoutService } from '../../services/checkout.service';
import { CheckoutRequest } from '../../models/interfaces';
import { addIcons } from 'ionicons';
import { 
  checkmark, 
  homeOutline, 
  briefcaseOutline, 
  add, 
  cardOutline, 
  qrCodeOutline, 
  locationOutline, 
  checkmarkCircle, 
  arrowForward,
  hourglass,
  checkmarkCircleOutline,
  walletOutline,
  logoPaypal
} from 'ionicons/icons';

@Component({
  selector: 'app-checkout',
  template: `
    <app-custom-header title="Checkout" [backButton]="true"></app-custom-header>
    
    <ion-content [fullscreen]="true" class="ion-padding">
      
      <!-- Stepper Visual Simples -->
      <div class="stepper">
        <div class="step" [class.active]="currentStep() >= 1">1</div>
        <div class="line" [class.active]="currentStep() >= 2"></div>
        <div class="step" [class.active]="currentStep() >= 2">2</div>
        <div class="line" [class.active]="currentStep() >= 3"></div>
        <div class="step" [class.active]="currentStep() >= 3">3</div>
      </div>

      <!-- Passo 1: Endereço -->
      @if (currentStep() === 1) {
        <div class="step-content">
          <h2>Endereço de Entrega</h2>
          
          <ion-radio-group value="home">
            <ion-card class="address-card selected">
              <ion-card-content>
                <div class="address-header">
                  <ion-radio value="home"></ion-radio>
                  <div class="address-label">
                    <h3>Casa</h3>
                    <p>Rua das Flores, 123</p>
                    <p>São Paulo, SP - 01000-000</p>
                  </div>
                </div>
              </ion-card-content>
            </ion-card>

            <ion-card class="address-card">
              <ion-card-content>
                <div class="address-header">
                  <ion-radio value="work"></ion-radio>
                  <div class="address-label">
                    <h3>Trabalho</h3>
                    <p>Av. Paulista, 1000</p>
                    <p>São Paulo, SP - 01310-100</p>
                  </div>
                </div>
              </ion-card-content>
            </ion-card>
          </ion-radio-group>

          <ion-button expand="block" fill="outline" class="ion-margin-top">
            + Novo Endereço
          </ion-button>
        </div>
      }

      <!-- Passo 2: Pagamento -->
      @if (currentStep() === 2) {
        <div class="step-content fade-in">
          <h2 class="section-title">Como você quer pagar?</h2>
          
          <ion-radio-group [value]="selectedPaymentMethod()" (ionChange)="selectedPaymentMethod.set($event.detail.value)">
            <div class="payment-option" [class.selected]="selectedPaymentMethod() === 'credit'">
              <ion-radio value="credit" labelPlacement="end">Cartão de Crédito</ion-radio>
              <ion-icon name="card-outline" class="option-icon"></ion-icon>
            </div>
            
            <div class="payment-option" [class.selected]="selectedPaymentMethod() === 'pix'">
              <ion-radio value="pix" labelPlacement="end">PIX (5% de desconto)</ion-radio>
              <ion-icon name="qr-code-outline" class="option-icon"></ion-icon>
            </div>

            <div class="payment-option" [class.selected]="selectedPaymentMethod() === 'paypal'">
              <ion-radio value="paypal" labelPlacement="end">PayPal</ion-radio>
              <ion-icon name="logo-paypal" class="option-icon"></ion-icon>
            </div>

            <div class="payment-option" [class.selected]="selectedPaymentMethod() === 'mercadopago'">
              <ion-radio value="mercadopago" labelPlacement="end">Mercado Pago</ion-radio>
              <ion-icon name="wallet-outline" class="option-icon"></ion-icon>
            </div>
          </ion-radio-group>


          @if (selectedPaymentMethod() === 'credit') {
            <div class="card-form fade-in">
              <ion-input 
                label="Número do Cartão" 
                labelPlacement="stacked" 
                fill="outline" 
                placeholder="0000 0000 0000 0000"
                shape="round"
                class="custom-input"
              ></ion-input>
              
              <div class="form-row">
                <ion-input 
                  label="Validade" 
                  labelPlacement="stacked" 
                  fill="outline" 
                  placeholder="MM/AA"
                  shape="round"
                  class="custom-input"
                ></ion-input>
                <ion-input 
                  label="CVV" 
                  labelPlacement="stacked" 
                  fill="outline" 
                  placeholder="123"
                  shape="round"
                  class="custom-input"
                ></ion-input>
              </div>
              
              <ion-input 
                label="Nome no Cartão" 
                labelPlacement="stacked" 
                fill="outline" 
                placeholder="Nome impresso no cartão"
                shape="round"
                class="custom-input"
              ></ion-input>

              <div class="save-card">
                <ion-checkbox>Salvar cartão para futuras compras</ion-checkbox>
              </div>
            </div>
          }

          @if (selectedPaymentMethod() === 'paypal') {
            <div class="payment-info-box fade-in">
              <p>Você será redirecionado para o PayPal para finalizar sua compra com segurança.</p>
            </div>
          }

          @if (selectedPaymentMethod() === 'mercadopago') {
            <div class="payment-info-box fade-in">
              <p>Você será redirecionado para o Mercado Pago para finalizar sua compra.</p>
            </div>
          }
          
          @if (selectedPaymentMethod() === 'pix') {
            <div class="payment-info-box fade-in">
              <p>O código PIX será gerado na próxima etapa. O pagamento é aprovado instantaneamente.</p>
            </div>
          }
        </div>
      }

      <!-- Passo 3: Revisão -->
      @if (currentStep() === 3) {
        <div class="step-content">
          <h2>Revisão do Pedido</h2>
          
          <ion-list lines="none">
            @for (item of cartService.items(); track item.product.id) {
              <ion-item>
                <ion-label>
                  <h3>{{ item.product.name }}</h3>
                  <p>Qtd: {{ item.quantity }}</p>
                </ion-label>
                <div slot="end">
                  {{ (item.product.discountPrice || item.product.price) * item.quantity | currency:'BRL' }}
                </div>
              </ion-item>
            }
          </ion-list>

          <div class="summary ion-padding">
            <div class="row">
              <span>Subtotal</span>
              <span>{{ cartService.total() | currency:'BRL' }}</span>
            </div>
            <div class="row">
              <span>Frete</span>
              <span>R$ 15,00</span>
            </div>
            <div class="row total">
              <span>Total</span>
              <span>{{ cartService.total() + 15 | currency:'BRL' }}</span>
            </div>
          </div>
        </div>
      }

    </ion-content>

    <ion-footer>
      <ion-toolbar>
        <div class="ion-padding">
          <ion-button expand="block" (click)="nextStep()">
            {{ currentStep() === 3 ? 'Confirmar Pedido' : 'Continuar' }}
          </ion-button>
        </div>
      </ion-toolbar>
    </ion-footer>
  `,
  styles: [`
    .stepper {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 2rem;
      
      .step {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: #e5e7eb;
        color: #6b7280;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        transition: all 0.3s;
        
        &.active {
          background: var(--ion-color-primary);
          color: white;
        }
      }
      
      .line {
        width: 40px;
        height: 2px;
        background: #e5e7eb;
        margin: 0 8px;
        transition: all 0.3s;
        
        &.active {
          background: var(--ion-color-primary);
        }
      }
    }

    h2 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 1rem;
    }

    .address-card {
      margin: 0 0 1rem;
      border: 1px solid transparent;
      
      &.selected {
        border-color: var(--ion-color-primary);
        background: var(--ion-color-light);
      }
      
      .address-header {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
      }
      
      h3 {
        margin: 0 0 0.25rem;
        font-size: 1rem;
        font-weight: 600;
      }
      
      p {
        margin: 0;
        font-size: 0.9rem;
        color: var(--ion-color-medium);
      }
    }

    .payment-form {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      
      .row {
        display: flex;
        gap: 1rem;
      }
    }
    
    .pix-icon {
      font-weight: bold;
      color: var(--ion-color-success);
      font-size: 0.8rem;
      border: 1px solid currentColor;
      padding: 2px 4px;
      border-radius: 4px;
    }

    .summary {
      background: var(--ion-color-light);
      border-radius: 8px;
      
      .row {
        display: flex;
        justify-content: space-between;
        margin-bottom: 0.5rem;
        
        &.total {
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #ddd;
          font-weight: bold;
          font-size: 1.2rem;
          color: var(--ion-color-primary);
        }
      }
    }
  `],
  standalone: true,
  imports: [CommonModule, IonicModule, CustomHeaderComponent]
})
/**
 * Página responsável pelo fluxo de checkout (endereço, pagamento e revisão).
 */
export class CheckoutPage {
  currentStep = signal(1);
  selectedPaymentMethod = signal('credit');
  cartService = inject(CartService);
  checkoutService = inject(CheckoutService);
  toastCtrl = inject(ToastController);
  navCtrl = inject(NavController);

  constructor() {
    addIcons({ 
      cardOutline, 
      locationOutline, 
      checkmarkCircleOutline,
      walletOutline,
      logoPaypal,
      qrCodeOutline,
      hourglass
    });
  }

  /**
   * Avança para o próximo passo do checkout ou finaliza se for o último.
   */
  async nextStep() {
    if (this.currentStep() < 3) {
      this.currentStep.update(v => v + 1);
    } else {
      await this.finishOrder();
    }
  }

  /**
   * Finaliza o pedido, enviando os dados para o backend.
   * Exibe mensagens de sucesso ou erro conforme o resultado.
   */
  async finishOrder() {
    const loading = await this.toastCtrl.create({
      message: 'Processando pedido...',
      duration: 0,
      position: 'middle',
      icon: 'hourglass'
    });
    await loading.present();

    const request: CheckoutRequest = {
      items: this.cartService.items().map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      })),
      paymentMethod: this.selectedPaymentMethod().toUpperCase()
    };

    this.checkoutService.processCheckout(request).subscribe({
      next: async (payment) => {
        await loading.dismiss();
        this.cartService.clear();
        
        const successToast = await this.toastCtrl.create({
          header: 'Sucesso!',
          message: `Pedido #${payment.transactionId || 'realizado'} confirmado!`,
          duration: 3000,
          position: 'bottom',
          color: 'success',
          icon: 'checkmark-circle-outline'
        });
        await successToast.present();

        this.navCtrl.navigateRoot('/tabs/home');
      },
      error: async (err) => {
        await loading.dismiss();
        console.error(err);
        const errorToast = await this.toastCtrl.create({
          header: 'Erro',
          message: 'Falha ao processar pagamento. Verifique os dados.',
          duration: 3000,
          position: 'bottom',
          color: 'danger'
        });
        await errorToast.present();
      }
    });
  }
}
