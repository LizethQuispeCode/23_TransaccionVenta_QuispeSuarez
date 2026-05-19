import { Component, OnInit } from '@angular/core';
import { VentasService } from '../../services/ventas.service';
import { SaleListItem } from '../../../../shared/interfaces/sale.interface';
import { filterSales, SaleSortOption, sortSales } from '../../hooks/sales.hook';

@Component({
  selector: 'app-ventas-lista',
  standalone: false,
  templateUrl: './ventas-lista.component.html',
  styleUrl: './ventas-lista.component.css'
})
export class VentasListaComponent implements OnInit {
  ventas: SaleListItem[] = [];
  loading = true;
  errorMessage = '';
  searchTerm = '';
  sortBy: SaleSortOption = 'date-desc';

  constructor(private ventasService: VentasService) {}

  ngOnInit(): void {
    this.loadSales();
  }

  get filteredSales(): SaleListItem[] {
    return sortSales(filterSales(this.ventas, this.searchTerm), this.sortBy);
  }

  loadSales(): void {
    this.loading = true;
    this.errorMessage = '';

    this.ventasService.listarVentas().subscribe({
      next: sales => {
        this.ventas = sales;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'No fue posible cargar el historial de ventas.';
      }
    });
  }

  trackBySaleId(_: number, sale: SaleListItem): number {
    return sale.id;
  }
}