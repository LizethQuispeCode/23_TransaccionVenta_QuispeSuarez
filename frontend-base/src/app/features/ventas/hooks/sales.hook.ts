import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Product } from '../../../shared/interfaces/product.interface';
import { Client } from '../../../shared/interfaces/client.interface';
import { SaleItemPayload, SaleListItem, CreateSaleRequest } from '../../../shared/interfaces/sale.interface';
import { calculateSubtotal, normalizeText } from '../../../shared/helpers/sale.helpers';

export type SaleSortOption = 'date-desc' | 'date-asc' | 'total-desc' | 'total-asc' | 'client-asc';

export function createSaleItemGroup(fb: FormBuilder): FormGroup {
  return fb.group({
    productId: [null, Validators.required],
    quantity: [1, [Validators.required, Validators.min(1)]],
    unitPrice: [0],
    stock: [0],
    productName: ['']
  });
}

export function patchSaleItemWithProduct(group: FormGroup, product?: Product): void {
  if (!product) {
    group.patchValue({
      unitPrice: 0,
      stock: 0,
      productName: ''
    }, { emitEvent: false });
    return;
  }

  group.patchValue({
    unitPrice: product.price,
    stock: product.stock,
    productName: product.name
  }, { emitEvent: false });

  const quantityControl = group.get('quantity');
  quantityControl?.setValidators([
    Validators.required,
    Validators.min(1),
    Validators.max(product.stock)
  ]);
  quantityControl?.updateValueAndValidity({ emitEvent: false });
}

export function buildSalePayload(
  client: Client,
  items: SaleItemPayload[],
  saleDate: string
): CreateSaleRequest {
  return {
    clientId: client.id,
    clientName: client.name,
    saleDate,
    items,
    total: items.reduce((accumulator, item) => accumulator + Number(item.subtotal || 0), 0)
  };
}

export function toSaleItemPayload(group: AbstractControl, product?: Product): SaleItemPayload {
  const quantity = Number(group.get('quantity')?.value || 0);
  const unitPrice = Number(group.get('unitPrice')?.value || 0);
  const stock = Number(group.get('stock')?.value || product?.stock || 0);

  return {
    productId: Number(group.get('productId')?.value || product?.id || 0),
    productName: group.get('productName')?.value || product?.name || 'Producto',
    quantity,
    unitPrice,
    subtotal: calculateSubtotal(quantity, unitPrice),
    stock
  };
}

export function filterSales(sales: SaleListItem[], searchTerm: string): SaleListItem[] {
  const normalizedSearch = normalizeText(searchTerm);

  if (!normalizedSearch) {
    return sales;
  }

  return sales.filter(sale => {
    const searchableValues = [sale.clientName, sale.saleDate, String(sale.total), String(sale.productCount)];
    return searchableValues.some(value => normalizeText(value).includes(normalizedSearch));
  });
}

export function sortSales(sales: SaleListItem[], sortBy: SaleSortOption): SaleListItem[] {
  const sorted = [...sales];

  return sorted.sort((left, right) => {
    switch (sortBy) {
      case 'date-asc':
        return left.saleDate.localeCompare(right.saleDate);
      case 'total-desc':
        return Number(right.total) - Number(left.total);
      case 'total-asc':
        return Number(left.total) - Number(right.total);
      case 'client-asc':
        return left.clientName.localeCompare(right.clientName);
      case 'date-desc':
      default:
        return right.saleDate.localeCompare(left.saleDate);
    }
  });
}