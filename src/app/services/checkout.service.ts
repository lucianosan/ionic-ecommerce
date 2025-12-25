import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CheckoutRequest, Payment } from '../models/interfaces';

/**
 * Serviço responsável pelo processamento de pagamentos e finalização de pedidos.
 */
@Injectable({
  providedIn: 'root'
})
export class CheckoutService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/checkout`;

  /**
   * Envia os dados do pedido para processamento no backend.
   * @param request Objeto contendo os itens do pedido e método de pagamento.
   * @returns Observable contendo os dados do pagamento processado.
   */
  processCheckout(request: CheckoutRequest): Observable<Payment> {
    return this.http.post<Payment>(this.apiUrl, request);
  }
}
