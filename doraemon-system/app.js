const express = require('express');
const app = express();
const PORT = 3000;

// EJSをテンプレートエンジンとして設定
app.set('view engine', 'ejs');

// ひみつ道具のデータ
const tools = [
  { id: 1, name: 'どこでもドア', description: '好きな場所へ移動できる道具' },
  { id: 2, name: 'ビッグライト', description: '物を大きくする道具' },
  { id: 3, name: 'アンキパン', description: '文字を写して食べると覚えられる道具' },
  { id: 4, name: 'ほんやくコンニャク', description: '言葉を翻訳する道具' },
  { id: 5, name: 'タイムマシン', description: '時間を移動する乗り物' },
  { id: 6, name: 'グルメテーブルかけ', description: '食べたい料理を出す道具' },
  { id: 7, name: '分身ハンマー', description: '自分の分身を作る道具' },
  { id: 8, name: '取り寄せバッグ', description: '離れた場所にある物を取り寄せる道具' },
  { id: 9, name: '未来小切手帳', description: '未来に関係するお金の道具' },
  { id: 10, name: '独裁スイッチ', description: '物語に登場する特殊な道具' }
];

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
