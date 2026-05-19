USE StudentCRUD;
GO

INSERT INTO dbo.students (nombre, apellido, correo, telefono, edad, carrera, codigo, direccion)
VALUES ('Ana', 'Torres', 'ana.torres@demo.com', '987654321', 21, 'Ingeniería de Sistemas', 'EST-1001', 'Av. Los Álamos 123');
GO

INSERT INTO dbo.students (nombre, apellido, correo, telefono, edad, carrera, codigo, direccion)
VALUES ('Luis', 'Paredes', 'luis.paredes@demo.com', '912345678', 23, 'Administración', 'EST-1002', 'Jr. Las Flores 456');
GO

INSERT INTO dbo.students (nombre, apellido, correo, telefono, edad, carrera, codigo, direccion)
VALUES ('María', 'Rojas', 'maria.rojas@demo.com', '998877665', 19, 'Marketing', 'EST-1003', 'Calle Primavera 789');
GO

INSERT INTO dbo.students (nombre, apellido, correo, telefono, edad, carrera, codigo, direccion)
VALUES ('Carla', 'Mendoza', 'carla.mendoza@demo.com', '955443322', 22, 'Diseño Gráfico', 'EST-1004', 'Av. Central 321');
GO

INSERT INTO dbo.students (nombre, apellido, correo, telefono, edad, carrera, codigo, direccion)
VALUES ('José', 'Vargas', 'jose.vargas@demo.com', '944332211', 24, 'Contabilidad', 'EST-1005', 'Jr. Comercio 654');
GO

INSERT INTO dbo.customers (id, name, document, email, phone)
VALUES
(1, 'Andrea López', '1002003001', 'andrea.lopez@demo.com', '3001234567'),
(2, 'Carlos Pérez', '1002003002', 'carlos.perez@demo.com', '3009876543'),
(3, 'Mariana Ruiz', '1002003003', 'mariana.ruiz@demo.com', '3014567890'),
(4, 'Juan Torres', '1002003004', 'juan.torres@demo.com', '3025557788');
GO

INSERT INTO dbo.products (id, name, sku, category, price, stock, description)
VALUES
(1, 'Laptop Pro 14', 'LP-14-001', 'Tecnología', 3200.00, 8, 'Portátil para trabajo y estudio.'),
(2, 'Audífonos Bluetooth', 'AB-002', 'Accesorios', 180.00, 24, 'Auriculares inalámbricos con cancelación pasiva.'),
(3, 'Monitor 27"', 'MN-027', 'Tecnología', 890.00, 12, 'Pantalla IPS Full HD.'),
(4, 'Teclado Mecánico', 'TM-004', 'Accesorios', 240.00, 15, 'Teclado retroiluminado para productividad.'),
(5, 'Mouse Inalámbrico', 'MI-005', 'Accesorios', 95.00, 30, 'Mouse ergonómico con batería de larga duración.');
GO

INSERT INTO dbo.sales (id, client_id, client_name, sale_date, total, created_at)
VALUES
(1001, 1, 'Andrea López', CONVERT(NVARCHAR(20), GETDATE(), 23), 3470.00, CONVERT(NVARCHAR(50), SYSDATETIME(), 126)),
(1002, 2, 'Carlos Pérez', CONVERT(NVARCHAR(20), GETDATE(), 23), 1230.00, CONVERT(NVARCHAR(50), SYSDATETIME(), 126));
GO

INSERT INTO dbo.sale_items (sale_id, product_id, product_name, quantity, unit_price, subtotal, stock)
VALUES
(1001, 1, 'Laptop Pro 14', 1, 3200.00, 3200.00, 8),
(1001, 2, 'Audífonos Bluetooth', 1, 180.00, 180.00, 24),
(1001, 5, 'Mouse Inalámbrico', 1, 95.00, 95.00, 30),
(1002, 3, 'Monitor 27"', 1, 890.00, 890.00, 12),
(1002, 4, 'Teclado Mecánico', 1, 240.00, 240.00, 15),
(1002, 5, 'Mouse Inalámbrico', 1, 95.00, 95.00, 30);
GO