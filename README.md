# Mockly

Fake REST API generator. Send a simple schema, get a ready-to-use API with fake data.

## Features
- Generate tables with fake data (Faker) from a JSON schema
- Full CRUD, pagination, filtering, sorting
- API key per user (isolated tables)
- Rate limiting
- Reset data endpoint

## Stack
Node.js, Express, MySQL

## Setup
git clone https://github.com/mobusines10/mockly.git
cd mockly
npm install
Create a .env file:
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=mockly
Create the database, then run:
node index.js
## Usage
All requests (except /register) need the header x-api-key.

# 1. Get an API key
POST /register

# 2. Create a resource
POST /resources
{ "name": "users", "fields": { "name": "name", "email": "email", "age": "number" }, "count": 50 }

# 3. Use it
GET    /api/users?page=1&limit=10&sort=age&order=desc&age=25
GET    /api/users/:id
POST   /api/users
PUT    /api/users/:id
DELETE /api/users/:id
POST   /api/users/reset?count=20
Field types: name, email, number, text.