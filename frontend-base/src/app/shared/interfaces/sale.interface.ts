export interface SaleItemPayload {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  stock: number;
}

export interface CreateSaleRequest {
  clientId: number;
  clientName: string;
  saleDate: string;
  items: SaleItemPayload[];
  total: number;
}

export interface SaleRecord extends CreateSaleRequest {
  id: number;
  createdAt: string;
}

export interface SaleListItem {
  id: number;
  clientName: string;
  saleDate: string;
  total: number;
  productCount: number;
  createdAt: string;
  items: SaleItemPayload[];
}