const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

// разрешаем доступ (CORS)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('Access-Control-Allow-Methods', '*');
  next();
});

const FILE = path.join(__dirname, 'data.json');

// отдать сайт
app.use(express.static(__dirname));

// получить всех
app.get('/students', (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});

// добавить
app.post('/students', (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  data.push(req.body);
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  res.send("OK");
});

// изменить статус
app.put('/students', (req, res) => {
  let data = JSON.parse(fs.readFileSync(FILE));

  data = data.map(s =>
    s.name === req.body.name ? { ...s, status: req.body.status } : s
  );

  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
  res.send("UPDATED");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("SERVER RUNNING ON " + PORT));