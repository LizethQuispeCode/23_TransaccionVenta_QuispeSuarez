package ap2.nombreapellido.repository.impl;

import ap2.nombreapellido.model.Customer;
import ap2.nombreapellido.repository.CustomerRepository;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Repository
public class InMemoryCustomerRepository implements CustomerRepository {

  private final List<Customer> customers = new ArrayList<>(List.of(
      new Customer(1L, "Andrea López", "1002003001", "andrea.lopez@demo.com", "3001234567"),
      new Customer(2L, "Carlos Pérez", "1002003002", "carlos.perez@demo.com", "3009876543"),
      new Customer(3L, "Mariana Ruiz", "1002003003", "mariana.ruiz@demo.com", "3014567890"),
      new Customer(4L, "Juan Torres", "1002003004", "juan.torres@demo.com", "3025557788")
  ));

  @Override
  public List<Customer> findAll() {
    return new ArrayList<>(customers);
  }

  @Override
  public Optional<Customer> findById(Long id) {
    return customers.stream().filter(customer -> customer.getId().equals(id)).findFirst();
  }
}