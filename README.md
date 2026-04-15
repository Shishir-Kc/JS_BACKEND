# JS_BACKEND

A lightweight Cloudflare Workers backend built with [Hono](https://hono.dev/) framework and [Zod](https://zod.dev/) for schema validation.

## Tech Stack

- **Runtime**: Cloudflare Workers
- **Framework**: Hono
- **Validation**: Zod + @hono/zod-validator
- **Runtime**: Bun (for local development)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The server will start at `http://localhost:8787`

### Deployment

```bash
npm run deploy
```

### Type Generation

Generate TypeScript types for Cloudflare bindings:

```bash
npm run cf-typegen
```

## API Endpoints

### Base URL

```
GET /
```

Returns: `"this is a test backend code !"`

### User Routes (`/user`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/user/list` | Get all users |
| POST | `/user/add` | Add a new user |
| PATCH | `/user/update/:id` | Update a user by ID |
| DELETE | `/user/delete` | Delete a user by ID |

#### Get All Users

```bash
GET /user/list
```

Response:
```json
{
  "user-id-1": { "name": "John", "age": 25 },
  "user-id-2": { "name": "Jane", "age": 30 }
}
```

#### Add User

```bash
POST /user/add
Content-Type: application/json

{
  "name": "John",
  "age": 25
}
```

Response:
```json
{
  "id": "uuid",
  "user": { "name": "John", "age": 25 }
}
```

#### Update User

```bash
PATCH /user/update/:id
Content-Type: application/json

{
  "name": "John Updated",
  "age": 26
}
```

#### Delete User

```bash
DELETE /user/delete
Content-Type: application/json

{
  "id": "user-id-to-delete"
}
```

## Data Schema

### User Schema

```typescript
{
  name: string;
  age: number;
}
```

### User Info Schema (for update/delete)

```typescript
{
  id: string;
  name?: string;
  age?: number;
}
```

## Project Structure

```
JS_BACKEND/
├── src/
│   ├── index.ts        # Main application entry
│   └── routes/
│       └── user.ts     # User API routes
├── package.json
├── bun.lock
└── README.md
```

## Environment

When using TypeScript, pass `CloudflareBindings` as generics to Hono:

```typescript
// src/index.ts
import type { CloudflareBindings } from './types';

const app = new Hono<{ Bindings: CloudflareBindings }>();
```