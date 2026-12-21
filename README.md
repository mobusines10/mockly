# 🎭 Mockly

![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)

Fake REST API generator. Send a simple JSON schema and get a ready-to-use REST API filled with fake data, so frontend developers can start building without waiting for a backend.

## ✨ Features

- 🧱 Generate tables with fake data (Faker) from a JSON schema
- 🔁 Full CRUD with pagination, filtering and sorting
- 🔑 API key per user, with isolated tables
- 🚦 Rate limiting (60 requests/min per key)
- ♻️ Reset data endpoint

## 🛠 Tech Stack

Node.js · Express · MySQL · Faker

## 🚀 Getting Started

git clone https://github.com/mobusines10/mockly.git
cd mockly
npm install
Create a .env file:

PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=mockly
Create the database (CREATE DATABASE mockly;), then run:

node index.js
## 📖 API Reference

All endpoints except /register require the header x-api-key.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /register | Get a new API key |
| POST | /resources | Create a resource with fake data |
| GET | /api/:resource | List (pagination, filter, sort) |
| GET | /api/:resource/:id | Get one record |
| POST | /api/:resource | Add a record |
| PUT | /api/:resource/:id | Update a record |
| DELETE | /api/:resource/:id | Delete a record |
| POST | /api/:resource/reset?count=20 | Regenerate fake data |

Field types: name, email, number, text.

## 💡 Example

1. Create a resource

POST /resources
x-api-key: YOUR_KEY

{
  "name": "users",
  "fields": { "name": "name", "email": "email", "age": "number" },
  "count": 50
}
```json
{ "created": "users", "rows": 50 }

**2. Query it**

http
GET /api/users?page=1&limit=2&sort=age&order=desc


json
{
  "page": 1,
  "limit": 2,
  "total": 50,
  "data": [
    { "id": 12, "name": "Raphaelle Abshire", "email": "Charles.Kuphal@hotmail.com", "age": 98 },
    { "id": 7, "name": "Dr. Traci Wisozk", "email": "Wilfred.Kemmer29@yahoo.com", "age": 93 }
  ]
}

**Query params:** `page`, `limit`, `sort`, `order` (`asc`/`desc`), and any field name as a filter (e.g. `?age=25`).

## 📁 Project Structure

├── controllers/   # business logic
├── middleware/    # auth, rate limiter
├── routes/        # URL definitions
├── utils/         # schema helpers
├── db.js
└── index.js
`