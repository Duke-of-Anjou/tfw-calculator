# 🧮 Backend Calculator

An iPhone-style calculator that **does no maths itself**: every calculation is sent to an Express API, and the server sends back the answer.

Built during **The Founders' Web — Days 21–22**.

## How it works
```
[ iPhone-style UI ]  --POST /multiply {num1, num2}-->  [ Express API ]
                     <----------- { "result": 36 } ---
```

## API
| Method | Endpoint | Input | Example |
|---|---|---|---|
| GET | `/` | — | Usage guide |
| GET | `/:operation` | query `?num1=&num2=` | `/multiply?num1=3&num2=5` → `15` |
| POST | `/:operation` | JSON body `{ "num1", "num2" }` | `/add` `{ "num1": 6, "num2": 3 }` → `9` |

Operations: `add`, `subtract`, `multiply`, `divide`, `power`, `modulo`.
Errors return JSON, e.g. dividing by zero → `422 { "error": "Cannot divide by zero" }`.

## Tech
Node.js · Express · CORS · HTML/CSS/JavaScript

## Run it
```bash
cd backend
npm install
npm start          # http://localhost:3001
```
Then open `frontend/index.html`.

## Deploy (Vercel)
1. Backend: new Vercel project, root directory `backend`.
2. Put the backend URL in the `API_URL` constant at the top of `frontend/index.html`'s script.
3. Frontend: new Vercel project, root directory `frontend`.
