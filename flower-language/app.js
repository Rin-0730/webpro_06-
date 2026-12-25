const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3002;

const DATA_FILE = path.join(__dirname, 'data', 'flowers.json');
const flowers = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index', { flowers });
});

app.get('/flowers/:id', (req, res) => {
  const id = Number(req.params.id);
  const flower = flowers.find(flower => flower.id === id);

  if (!flower) {
    return res.status(404).send('花が見つかりません。');
  }

  res.render('detail', { flower });
});

app.listen(PORT, () => {
  console.log(`花言葉図鑑を起動しました：http://localhost:${PORT}`);
});
