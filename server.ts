import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'expenses.json');

app.use(cors());
app.use(express.json());

app.post('/expenses', (req, res) => {
  const expenses = fs.existsSync(DATA_FILE)
    ? JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
    : [];
  expenses.push(req.body);
  fs.writeFileSync(DATA_FILE, JSON.stringify(expenses, null, 2));
  res.status(201).json({ message: 'Expense added' });
});

app.get('/expenses', (req, res) => {
  const expenses = fs.existsSync(DATA_FILE)
    ? JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
    : [];
  res.json(expenses);
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
