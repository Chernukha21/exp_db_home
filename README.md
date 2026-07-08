# Phones Sales API

Навчальний REST API проєкт для роботи з користувачами, телефонами та покупками телефонів.

Проєкт реалізований на **Node.js**, **Express** та **PostgreSQL**.

## Technologies

- Node.js
- Express
- PostgreSQL
- pg
- Yup

## Project structure

```text
src/
  controllers/
    phonesController.js
    usersController.js

  db/
    connection.js

  middlewares/
    pagination.js
    validation.js

  model/
    phonesModel.js
    userModel.js

  routes/
    phonesRouter.js
    usersRouter.js
    routes.js

  utils/
    schemas.js

  app.js
  server.js
```

## Database

The project uses PostgreSQL database `phones_sales`.

Main tables:

```text
users
phones
orders
phones_to_orders
```

Relationships:

```text
users → orders → phones_to_orders → phones
```

A user can have many orders.  
An order can contain many phones.  
Phones are connected to orders through `phones_to_orders`.

## Installation

```bash
npm install
```

## Start project

```bash
npm start
```

or for development:

```bash
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

## API endpoints

### Users

#### Get all users

```http
GET /api/users?page=1&results=10
```

Supports pagination.

Query parameters:

| Parameter | Description |
|---|---|
| `page` | Page number |
| `results` | Number of items per page |

#### Create user

```http
POST /api/users
Content-Type: application/json
```

Body:

```json
{
  "firstName": "Ivan",
  "lastName": "Gonta",
  "email": "ivan@test.com",
  "tel": "+380633456796"
}
```

#### Get user by id

```http
GET /api/users/:id
```

#### Update user by id

```http
PATCH /api/users/:id
Content-Type: application/json
```

Body:

```json
{
  "firstName": "Petro",
  "lastName": "Petrenko",
  "email": "petro@test.com",
  "tel": "+380631112233"
}
```

#### Delete user by id

```http
DELETE /api/users/:id
```

---

### Phones

#### Get all phones

```http
GET /api/phones?page=1&results=10
```

Supports pagination.

Example:

```http
GET /api/phones?page=2&results=5
```

#### Create phone

```http
POST /api/phones
Content-Type: application/json
```

Body:

```json
{
  "brand": "Apple",
  "model": "iPhone 15",
  "price": 999,
  "color": "black",
  "date_of_production": "2024-6-23"
}
```

Validation rules:

- `brand` is required
- `model` is required
- `price` must be a positive number
- `color` is required
- `date_of_production` must be in format `yyyy-m-d`

#### Get phone by id

```http
GET /api/phones/:id
```

#### Update phone by id

```http
PATCH /api/phones/:id
Content-Type: application/json
```

Partial update is supported.

Allowed fields:

```json
{
  "brand": "Samsung",
  "model": "Galaxy S24",
  "price": 899
}
```

You can send only one field:

```json
{
  "price": 799
}
```

#### Delete phone by id

```http
DELETE /api/phones/:id
```

---

### User phones

#### Get phones bought by specific user

```http
GET /api/users/:userId/phones
```

Example:

```http
GET /api/users/1/phones
```

Returns phones bought by user with id `1`.

#### Filter by brand

```http
GET /api/users/:userId/phones?brand=Apple
```

Example:

```http
GET /api/users/1/phones?brand=Apple
```

#### Filter by purchase period

```http
GET /api/users/:userId/phones?startDate=2024-01-01&endDate=2024-12-31
```

Example:

```http
GET /api/users/1/phones?startDate=2024-01-01&endDate=2024-12-31
```

#### Filter by brand and period

```http
GET /api/users/:userId/phones?brand=Apple&startDate=2024-01-01&endDate=2024-12-31
```

## Validation

The project uses **Yup** for request body validation.

Validation middleware checks incoming data before controller logic.

Example validation error response:

```json
{
  "message": "Validation Error",
  "errors": [
    "The price must be greater than 0"
  ]
}
```

## Pagination

Pagination is implemented through query parameters:

```http
GET /api/phones?page=2&results=5
```

Formula:

```js
offset = (page - 1) * results;
```

Example:

```text
page=1&results=5 → LIMIT 5 OFFSET 0
page=2&results=5 → LIMIT 5 OFFSET 5
page=3&results=5 → LIMIT 5 OFFSET 10
```

## Example HTTP requests

```http
### Get all phones
GET http://localhost:5000/api/phones?page=1&results=10

### Create phone
POST http://localhost:5000/api/phones
Content-Type: application/json

{
  "brand": "Google",
  "model": "Pixel 8a",
  "price": 499,
  "color": "gray",
  "date_of_production": "2024-6-23"
}

### Update phone
PATCH http://localhost:5000/api/phones/1
Content-Type: application/json

{
  "price": 399
}

### Delete phone
DELETE http://localhost:5000/api/phones/1

### Get user phones
GET http://localhost:5000/api/users/1/phones

### Get user phones by brand
GET http://localhost:5000/api/users/1/phones?brand=Apple

### Get user phones by brand and period
GET http://localhost:5000/api/users/1/phones?brand=Apple&startDate=2024-01-01&endDate=2024-12-31
```

## Status codes

| Code | Description |
|---|---|
| `200` | Successful request |
| `201` | Resource created |
| `400` | Bad request |
| `404` | Resource not found |
| `422` | Validation error |
| `500` | Server error |

## Notes

This project was created for educational purposes to practice:

- Express routing
- Controllers and models
- PostgreSQL queries
- JOINs
- Pagination
- Request validation
- Query parameters
- CRUD operations