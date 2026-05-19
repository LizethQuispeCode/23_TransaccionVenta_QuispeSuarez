import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Client } from '../../../../shared/interfaces/client.interface';
import { Product } from '../../../../shared/interfaces/product.interface';
import { CreateSaleRequest, SaleItemPayload } from '../../../../shared/interfaces/sale.interface';
import { calculateSubtotal, buildSaleRequest } from '../../../../shared/helpers/sale.helpers';
import { VentasService } from '../../services/ventas.service';
import {
  createSaleItemGroup,
  patchSaleItemWithProduct,
  toSaleItemPayload
} from '../../hooks/sales.hook';

@Component({
  selector: 'app-venta-registro',
  standalone: false,
  templateUrl: './venta-registro.component.html',
  styleUrl: './venta-registro.component.css'
})
export class VentaRegistroComponent implements OnInit {
  clientes: Client[] = [];
  productos: Product[] = [];
  loading = true;
  saving = false;
  submitted = false;
  errorMessage = '';
  successMessage = '';
  saleForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private ventasService: VentasService
  ) {
    this.saleForm = this.createSaleForm();
  }

  ngOnInit(): void {
    this.loadCatalogs();
  }

  get items(): FormArray {
    return this.saleForm.get('items') as FormArray;
  }

  get totalGeneral(): number {
    return this.items.controls.reduce((accumulator, control) => {
      const quantity = Number(control.get('quantity')?.value || 0);
      const unitPrice = Number(control.get('unitPrice')?.value || 0);
      return accumulator + calculateSubtotal(quantity, unitPrice);
    }, 0);
  }

  addItem(): void {
    this.items.push(createSaleItemGroup(this.fb));
  }

  removeItem(index: number): void {
    if (this.items.length === 1) {
      this.items.at(0).reset({
        productId: null,
        quantity: 1,
        unitPrice: 0,
        stock: 0,
        productName: ''
      });
      this.items.at(0).markAsUntouched();
      return;
    }

    this.items.removeAt(index);
  }

  onProductChange(index: number): void {
    const group = this.itemGroup(index);
    const productId = Number(group.get('productId')?.value || 0);
    const product = this.productos.find(item => item.id === productId);

    patchSaleItemWithProduct(group, product);

    if (product && Number(group.get('quantity')?.value || 0) > product.stock) {
      group.get('quantity')?.setValue(product.stock, { emitEvent: false });
    }
  }

  onQuantityChange(index: number): void {
    const group = this.itemGroup(index);
    const productId = Number(group.get('productId')?.value || 0);
    const product = this.productos.find(item => item.id === productId);

    if (!product) {
      return;
    }

    const quantityControl = group.get('quantity');
    quantityControl?.setValidators([
      Validators.required,
      Validators.min(1),
      Validators.max(product.stock)
    ]);
    quantityControl?.updateValueAndValidity({ emitEvent: false });
  }

  getProductOptions(index: number): Product[] {
    return this.productos;
  }

  getSelectedProduct(index: number): Product | undefined {
    const group = this.itemGroup(index);
    const productId = Number(group.get('productId')?.value || 0);
    return this.productos.find(product => product.id === productId);
  }

  getSubtotal(index: number): number {
    const group = this.itemGroup(index);
    const quantity = Number(group.get('quantity')?.value || 0);
    const unitPrice = Number(group.get('unitPrice')?.value || 0);

    return calculateSubtotal(quantity, unitPrice);
  }

  getProductStock(index: number): number {
    return Number(this.itemGroup(index).get('stock')?.value || 0);
  }

  submitSale(): void {
    this.submitted = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.saleForm.invalid) {
      this.saleForm.markAllAsTouched();
      this.errorMessage = 'Revisa los campos obligatorios, la cantidad y el stock disponible antes de registrar la venta.';
      return;
    }

    const clientId = Number(this.saleForm.get('clientId')?.value);
    const client = this.clientes.find(item => item.id === clientId);

    if (!client) {
      this.errorMessage = 'No se encontró el cliente seleccionado.';
      return;
    }

    const items = this.items.controls.map((group): SaleItemPayload => {
      const productId = Number(group.get('productId')?.value);
      const product = this.productos.find(item => item.id === productId);
      return toSaleItemPayload(group, product);
    });

    const payload: CreateSaleRequest = buildSaleRequest(client, items, String(this.saleForm.get('saleDate')?.value));

    this.saving = true;

    this.ventasService.registrarVenta(payload).subscribe({
      next: () => {
        this.successMessage = 'Venta registrada correctamente. El detalle quedó guardado en el historial.';
        this.saving = false;
        this.submitted = false;
        this.resetForm();
      },
      error: () => {
        this.errorMessage = 'No fue posible registrar la venta. Verifica la API o el modo mock.';
        this.saving = false;
      }
    });
  }

  hasItemError(index: number, controlName: string): boolean {
    const control = this.itemGroup(index).get(controlName);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  itemGroup(index: number): FormGroup {
    return this.items.at(index) as FormGroup;
  }

  private loadCatalogs(): void {
    this.loading = true;

    forkJoin({
      clients: this.ventasService.obtenerClientes(),
      products: this.ventasService.obtenerProductos()
    }).subscribe({
      next: result => {
        this.clientes = result.clients;
        this.productos = result.products;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'No fue posible cargar clientes o productos. Activa el modo mock si no existe backend.';
      }
    });
  }

  private resetForm(): void {
    this.saleForm = this.createSaleForm();
    this.items.clear();
    this.items.push(createSaleItemGroup(this.fb));
  }

  get salePreviewJson(): string {
    const clientId = Number(this.saleForm.get('clientId')?.value || 0);
    const client = this.clientes.find(item => item.id === clientId);
    const items = this.items.controls.map(group => {
      const productId = Number(group.get('productId')?.value);
      const product = this.productos.find(item => item.id === productId);
      return toSaleItemPayload(group, product);
    });

    return JSON.stringify(
      {
        clientId,
        clientName: client?.name || 'Cliente seleccionado',
        saleDate: this.saleForm.get('saleDate')?.value,
        items,
        total: this.totalGeneral
      },
      null,
      2
    );
  }

  private getTodayDate(): string {
    return new Date().toISOString().slice(0, 10);
  }

  private createSaleForm(): FormGroup {
    return this.fb.group({
      clientId: [null as number | null, Validators.required],
      saleDate: [this.getTodayDate(), Validators.required],
      items: this.fb.array([createSaleItemGroup(this.fb)])
    });
  }
}