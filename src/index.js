const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "App";

// 🔹 Health check (важно для Docker и CI)
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    env: process.env.NODE_ENV
  });
});

// 🔹 Главный роут
app.get('/', (req, res) => {
  res.json({
    message: `Welcome to ${APP_NAME}`
  });
});

// 🔹 Пример API
app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: "John" },
    { id: 2, name: "Jane" }
  ]);
});

// 🔹 POST (чтобы тестить CI и API)
app.post('/api/users', (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  res.status(201).json({
    id: Date.now(),
    name
  });
});

// 🔹 Симуляция ошибки (для тестов CI)
app.get('/error', (req, res) => {
  process.exit(1);
});

// 🔹 Запуск
app.listen(PORT, () => {
  console.log(`${APP_NAME} running on port ${PORT}`);
});