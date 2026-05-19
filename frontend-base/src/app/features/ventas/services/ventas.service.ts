import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { API_CONFIG } from '../../../core/utils/api-config';
import { Client } from '../../../shared/interfaces/client.interface';
import { Product } from '../../../shared/interfaces/product.interface';
import { CreateSaleRequest, SaleListItem, SaleRecord } from '../../../shared/interfaces/sale.interface';
import { calculateProductCount } from '../../../shared/helpers/sale.helpers';

@Injectable({
  providedIn: 'root'
})
export class VentasService {
  constructor(private http: HttpClient) {}

  obtenerClientes(): Observable<Client[]> {
    return this.http.get<Client[]>(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.clients}`).pipe(
      catchError(error => throwError(() => error))
    );
  }

  obtenerProductos(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.products}`).pipe(
      catchError(error => throwError(() => error))
    );
  }

  registrarVenta(request: CreateSaleRequest): Observable<SaleRecord> {
    return this.http.post<SaleRecord>(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.sales}`, request).pipe(
      catchError(error => throwError(() => error))
    );
  }

  listarVentas(): Observable<SaleListItem[]> {
    return this.http.get<SaleRecord[]>(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.sales}`).pipe(
      map(records => records.map(this.toListItem)),
      catchError(error => throwError(() => error))
    );
  }

  private readonly toListItem = (sale: SaleRecord): SaleListItem => ({
    id: sale.id,
    clientName: sale.clientName,
    saleDate: sale.saleDate,
    total: sale.total,
    productCount: calculateProductCount(sale.items),
    createdAt: sale.createdAt,
    items: sale.items
  });
}