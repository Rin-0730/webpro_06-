
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// JSONファイルの保存場所
const DATA_FILE = path.join(__dirname, 'data', 'tools.json');

// EJSをテンプレートエンジンとして設定
app.set('view engine', 'ejs');

// JSONファイルからひみつ道具のデータを読み込む
const tools = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));

// CSSや画像などを利用する設定
app.use(express.static(path.join(__dirname, 'public')));

// トップページ
app.get('/', (req, res) => {
  res.render('index', { tools: tools });
});

// ひみつ道具の詳細ページ
app.get('/tools/:id', (req, res) => {
  const id = Number(req.params.id);
  const tool = tools.find(tool => tool.id === id);

  if (!tool) {
    return res.status(404).send('道具が見つかりません');
  }

  res.render('detail', { tool: tool });
});

// サーバー起動
app.listen(PORT, () => {
  console.log(`サーバーを起動しました：http://localhost:${PORT}`);
});
