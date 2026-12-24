const express = require('express');
const path = require('path');
const sweets = require('./data/sweets.json');

const app = express();
const PORT = 3001;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index', { sweets });
});

app.get('/sweet/:id', (req, res) => {
  const sweet = sweets.find(item => item.id === Number(req.params.id));
  if (!sweet) return res.status(404).send('お菓子が見つかりませんでした。');
  res.render('detail', { sweet });
});

app.listen(PORT, () => {
  console.log(`アプリが起動しました: http://localhost:${PORT}`);
});
