import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware: allow the frontend (a different origin) to call us, and read JSON + form bodies
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Every operation lives in one table, so adding a new one is a single line
const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b,
  divide: (a, b) => {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
  },
  power: (a, b) => a ** b,
  modulo: (a, b) => {
    if (b === 0) throw new Error('Cannot take modulo by zero');
    return a % b;
  },
};

// Turn "3", 3 or "3.5" into a number, or complain
function readNumbers(source) {
  const num1 = Number(source.num1);
  const num2 = Number(source.num2);
  if (source.num1 === undefined || source.num2 === undefined || Number.isNaN(num1) || Number.isNaN(num2)) {
    const err = new Error('Send two numbers: num1 and num2');
    err.status = 400;
    throw err;
  }
  return [num1, num2];
}

function calculate(op, source) {
  const [num1, num2] = readNumbers(source);
  // Round away floating-point noise like 0.1 + 0.2 = 0.30000000000000004
  const result = Number(operations[op](num1, num2).toPrecision(12));
  return { operation: op, num1, num2, result };
}

// Home: a tiny guide to the API
app.get('/', (req, res) => {
  res.type('text').send(`Welcome to the Calculator API 🧮

POST /<operation>   body: { "num1": 6, "num2": 3 }
GET  /<operation>?num1=6&num2=3

Operations: ${Object.keys(operations).join(', ')}
Every answer looks like: { "operation": "add", "num1": 6, "num2": 3, "result": 9 }`);
});

// One GET route (query parameters) and one POST route (JSON body) for every operation
app.get('/:op', (req, res, next) => {
  if (!operations[req.params.op]) return next();
  try { res.json(calculate(req.params.op, req.query)); }
  catch (err) { res.status(err.status || 422).json({ error: err.message }); }
});

app.post('/:op', (req, res, next) => {
  if (!operations[req.params.op]) return next();
  try { res.json(calculate(req.params.op, req.body || {})); }
  catch (err) { res.status(err.status || 422).json({ error: err.message }); }
});

app.use((req, res) => res.status(404).json({ error: `No such endpoint: ${req.method} ${req.path}` }));

app.listen(PORT, () => console.log(`Calculator API listening on http://localhost:${PORT}`));

// Vercel runs the app from this export; app.listen above is for running it on your own computer
export default app;
