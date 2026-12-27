# Assignment 2 — Products API (Express)

- Full name: Zhiyembetov Azamat
- Group: SE-2534
- Variant: 4 — Products

The server uses PORT or 3030 by default. Data is stored in data/products.json.

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | / | API information (200) |
| GET | /api/products | All products (200) |
| GET | /api/products?category=audio | Case-insensitive category filter (200) |
| GET | /api/products/:id | One product (200 or 404) |
| POST | /api/products | Create (201 and Location header, or 400) |
| PUT | /api/products/:id | Replace (200, 400 or 404) |
| PATCH | /api/products/:id | Partial update (200, 400 or 404) |
| DELETE | /api/products/:id | Delete (204 or 404) |

POST and PUT require a nonempty name and category and a finite, nonnegative numeric price. inStock is optional and must be boolean. PATCH checks fields sent; unknown fields are ignored. Known paths with unsupported methods return 405 and Allow; unknown paths return JSON 404.

## Architecture

A request first enters the request ID, logger and JSON parsing middleware. The router matches the HTTP method and path, applying validation middleware for POST, PUT and PATCH. A controller calls the model, which handles validation rules, asynchronous JSON storage and product operations. The controller sends a JSON response, while asynchronous exceptions reach the final centralized error handler.

## What Express replaced

- Manual HTTP server request dispatch is replaced by app and router methods.
- Manual path matching and ID extraction are replaced by route parameters.
- Manual URL query parsing is replaced by req.query.
- Manual request stream reading and JSON parsing are replaced by express.json().
- Manual response serialization and headers are replaced by res.json(), res.status() and res.set().
- Express 5 forwards rejected promises from asynchronous controllers to error middleware.