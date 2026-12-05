# N5 - Books REST API

A simple REST-style API for one resource, **books**, built with the Node.js `http` module. The data is kept in an array inside the program (no database), and it starts with three sample books.

**Name:** Nick Irish Perez<br>
**Section:** IV-BSIT A

## How to run

```
cd n5-api
npm start
```

The API runs at `http://localhost:3000`. Test GET requests in the browser. For POST, PUT, and DELETE, use a tool like Postman or the Thunder Client extension in VS Code.

## Book format

```json
{ "id": 1, "title": "Noli Me Tangere", "author": "Jose Rizal", "year": 1887 }
```

## Endpoints

| Method | Endpoint | What it does | Success status |
|---|---|---|---|
| GET | `/api/books` | Returns all books | 200 |
| GET | `/api/books/:id` | Returns one book | 200 |
| POST | `/api/books` | Adds a new book from the JSON body and returns it | 201 |
| PUT | `/api/books/:id` | Updates an existing book from the JSON body | 200 |
| DELETE | `/api/books/:id` | Removes a book | 200 |

**Example POST / PUT body:**

```json
{ "title": "Atomic Habits", "author": "James Clear", "year": 2018 }
```

- POST needs `title`, `author`, and `year`.
- PUT accepts any of those fields, and only the fields you send are changed.

## Error responses


All responses are JSON, including errors.

| Status | When it happens |
|---|---|
| 400 | The body is not valid JSON, or a field is missing or invalid |
| 404 | The book id does not exist, or the route is unknown |
| 405 | The method is not allowed on that endpoint |