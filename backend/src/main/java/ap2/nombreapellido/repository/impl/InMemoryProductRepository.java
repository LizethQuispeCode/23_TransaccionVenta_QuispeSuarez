package ap2.nombreapellido.repository.impl;

import ap2.nombreapellido.model.Product;
import ap2.nombreapellido.repository.ProductRepository;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Repository
public class InMemoryProductRepository implements ProductRepository {

  private final List<Product> products = new ArrayList<>(List.of(
      new Product(1L, "Laptop Pro 14", "LP-14-001", "Tecnología", 3200.0, 8, "Portátil para trabajo y estudio."),
      new Product(2L, "Audífonos Bluetooth", "AB-002", "Accesorios", 180.0, 24, "Auriculares inalámbricos con cancelación pasiva."),
      new Product(3L, "Monitor 27\"", "MN-027", "Tecnología", 890.0, 12, "Pantalla IPS Full HD."),
      new Product(4L, "Teclado Mecánico", "TM-004", "Accesorios", 240.0, 15, "Teclado retroiluminado para productividad."),
      new Product(5L, "Mouse Inalámbrico", "MI-005", "Accesorios", 95.0, 30, "Mouse ergonómico con batería de larga duración.")
  ));

  @Override
  public List<Product> findAll() {
    return new ArrayList<>(products);
  }

  @Override
  public Optional<Product> findById(Long id) {
    return products.stream().filter(product -> product.getId().equals(id)).findFirst();
  }

  @Override
  public Product save(Product product) {
    products.removeIf(existing -> existing.getId().equals(product.getId()));
    products.add(product);
    return product;
  }
}