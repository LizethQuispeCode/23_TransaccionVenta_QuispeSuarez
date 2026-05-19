# FrontendBase

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.17.

## Development server

To start a local development server, run:

```bash
cd frontend-base
npm install
npm start
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Ventas

The sales module is available at `http://localhost:4200/dashboard/ventas`.

The Angular app consumes the Spring Boot backend at `http://localhost:8080/api`.

Available endpoints:

- `GET /api/customers`
- `GET /api/products`
- `GET /api/sales`
- `POST /api/sales`

The frontend is configured to call the live backend directly from `src/app/core/utils/api-config.ts`.

Example payload sent to the backend:

```json
{
	"clientId": 1,
	"clientName": "Andrea López",
	"saleDate": "2026-05-19",
	"items": [
		{
			"productId": 1,
			"productName": "Laptop Pro 14",
			"quantity": 2,
			"unitPrice": 3200,
			"subtotal": 6400,
			"stock": 8
		}
	],
	"total": 6400
}
```

Recommended conventional commits for this work:

```bash
feat(ventas): add sales transaction module
feat(core): configure http client and interceptor
docs(readme): add sales flow and API example
```

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
