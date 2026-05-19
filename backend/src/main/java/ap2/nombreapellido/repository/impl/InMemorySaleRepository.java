package ap2.nombreapellido.repository.impl;

import ap2.nombreapellido.model.SaleRecord;
import ap2.nombreapellido.repository.SaleRepository;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;

@Repository
public class InMemorySaleRepository implements SaleRepository {

  private final List<SaleRecord> sales = new ArrayList<>(List.of(
      new SaleRecord(),
      new SaleRecord()
  ));

  public InMemorySaleRepository() {
    sales.clear();
  }

  @Override
  public List<SaleRecord> findAll() {
    return new ArrayList<>(sales);
  }

  @Override
  public SaleRecord save(SaleRecord saleRecord) {
    sales.add(0, saleRecord);
    return saleRecord;
  }
}