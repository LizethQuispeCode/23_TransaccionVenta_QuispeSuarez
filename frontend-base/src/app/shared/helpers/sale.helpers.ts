import { Client } from '../interfaces/client.interface';
import { SaleItemPayload, SaleListItem, SaleRecord, CreateSaleRequest } from '../interfaces/sale.interface';
import { SaleSummary } from '../models/sale-summary.model';

export function roundMoney(value: number): number {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function calculateSubtotal(quantity: number, unitPrice: number): number {
  return roundMoney(Number(quantity || 0) * Number(unitPrice || 0));
}

export function calculateTotal(items: SaleItemPayload[]): number {
  return roundMoney(items.reduce((accumulator, item) => accumulator + Number(item.subtotal || 0), 0));
}

export function calculateProductCount(items: SaleItemPayload[]): number {
  return items.reduce((accumulator, item) => accumulator + Number(item.quantity || 0), 0);
}

export function normalizeText(value: string): string {
  return (value || '').toLowerCase().trim();
}

export function calculateSaleSummary(sales: SaleListItem[]): SaleSummary {
  const salesCount = sales.length;
  const totalRevenue = roundMoney(sales.reduce((accumulator, sale) => accumulator + Number(sale.total || 0), 0));
  const productsSold = sales.reduce((accumulator, sale) => accumulator + Number(sale.productCount || 0), 0);

  return {
    salesCount,
    totalRevenue,
    productsSold,
    averageTicket: salesCount ? roundMoney(totalRevenue / salesCount) : 0
  };
}

export function buildSaleRequest(
  client: Client,
  items: SaleItemPayload[],
  saleDate: string
): CreateSaleRequest {
  return {
    clientId: client.id,
    clientName: client.name,
    saleDate,
    items,
    total: calculateTotal(items)
  };
}

export function buildSaleRecord(request: CreateSaleRequest, id: number): SaleRecord {
  return {
    ...request,
    id,
    createdAt: new Date().toISOString()
  };
}