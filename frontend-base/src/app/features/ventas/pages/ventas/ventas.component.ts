import { Component, OnInit } from '@angular/core';
import { VentasService } from '../../services/ventas.service';
import { DEFAULT_SALE_SUMMARY, SaleSummary } from '../../../../shared/models/sale-summary.model';
import { calculateSaleSummary } from '../../../../shared/helpers/sale.helpers';
import { SaleListItem } from '../../../../shared/interfaces/sale.interface';

@Component({
  selector: 'app-ventas',
  standalone: false,
  templateUrl: './ventas.component.html',
  styleUrl: './ventas.component.css'
})
export class VentasComponent implements OnInit {
  resumen: SaleSummary = DEFAULT_SALE_SUMMARY;
  loading = true;
  errorMessage = '';

  constructor(private ventasService: VentasService) {}

  ngOnInit(): void {
    this.loadSummary();
  }

  private loadSummary(): void {
    this.loading = true;
    this.errorMessage = '';

    this.ventasService.listarVentas().subscribe({
      next: (sales: SaleListItem[]) => {
        this.resumen = calculateSaleSummary(sales);
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'No fue posible cargar el resumen de ventas. Revisa la API o activa el modo mock.';
        this.loading = false;
      }
    });
  }
}