import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Product } from '../models/interfaces';

/**
 * Serviço responsável por gerenciar operações relacionadas a produtos.
 * Permite buscar produtos, obter detalhes e filtrar por categoria.
 */
@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/products`;

  /**
   * Obtém a lista completa de produtos disponíveis.
   * @returns Observable contendo um array de produtos.
   */
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  /**
   * Busca os detalhes de um produto específico pelo ID.
   * @param id Identificador único do produto.
   * @returns Observable contendo os dados do produto.
   */
  getProductById(id: string): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  /**
   * Filtra produtos com base em uma categoria específica.
   * @param category Nome da categoria para filtragem.
   * @returns Observable contendo a lista de produtos da categoria.
   */
  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/category/${category}`);
  }
}
