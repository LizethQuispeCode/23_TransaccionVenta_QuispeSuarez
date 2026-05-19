export interface SaleSummary {
  salesCount: number;
  totalRevenue: number;
  productsSold: number;
  averageTicket: number;
}

export const DEFAULT_SALE_SUMMARY: SaleSummary = {
  salesCount: 0,
  totalRevenue: 0,
  productsSold: 0,
  averageTicket: 0
};