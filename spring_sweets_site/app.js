"use strict";

const express = require('express');
const path = require('path');

// 既存のお菓子データを読み込み、変数で管理する
let sweets = require('./data/sweets.json');

const app = express();
const PORT = 3001;

// 基本設定
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// 改行区切りの入力を配列に変換する
function toArray(value) {
    if (!value) return [];

    return value
        .split('\n')
        .map(item => item.trim())
        .filter(item => item !== '');
}

// IDからお菓子を検索する
function findSweet(id) {
    return sweets.find(item => item.id === Number(id));
}

// 一覧表示
app.get('/', (req, res) => {
    res.render('index', { sweets });
});

// 新規登録画面
app.get('/sweet/create', (req, res) => {
    res.render('new');
});

// 新規登録処理
app.post('/sweet', (req, res) => {
    const { name, description, notes } = req.body;

    if (!name || !description) {
        return res.status(400).send('お菓子の名前と説明を入力してください。');
    }

    const newSweet = {
        id: sweets.length
            ? Math.max(...sweets.map(item => item.id)) + 1
            : 1,
        name,
        photos: toArray(req.body.photos),
        photoCaptions: toArray(req.body.photoCaptions),
        description,
        ingredients: toArray(req.body.ingredients),
        steps: toArray(req.body.steps),
        notes: notes || ''
    };

    sweets.push(newSweet);

    res.redirect(`/sweet/${newSweet.id}`);
});

// 編集画面
app.get('/sweet/:id/edit', (req, res) => {
    const sweet = findSweet(req.params.id);

    if (!sweet) {
        return res.status(404).send('お菓子が見つかりませんでした。');
    }

    res.render('edit', { sweet });
});

// 編集・更新処理
app.post('/sweet/:id/update', (req, res) => {
    const sweet = findSweet(req.params.id);

    if (!sweet) {
        return res.status(404).send('お菓子が見つかりませんでした。');
    }

    const { name, description, notes } = req.body;

    if (!name || !description) {
        return res.status(400).send('お菓子の名前と説明を入力してください。');
    }

    sweet.name = name;
    sweet.photos = toArray(req.body.photos);
    sweet.photoCaptions = toArray(req.body.photoCaptions);
    sweet.description = description;
    sweet.ingredients = toArray(req.body.ingredients);
    sweet.steps = toArray(req.body.steps);
    sweet.notes = notes || '';

    res.redirect(`/sweet/${sweet.id}`);
});

// 削除処理
app.post('/sweet/:id/delete', (req, res) => {
    const id = Number(req.params.id);
    const index = sweets.findIndex(item => item.id === id);

    if (index === -1) {
        return res.status(404).send('お菓子が見つかりませんでした。');
    }

    sweets.splice(index, 1);

    res.redirect('/');
});

// 詳細表示
app.get('/sweet/:id', (req, res) => {
    const sweet = findSweet(req.params.id);

    if (!sweet) {
        return res.status(404).send('お菓子が見つかりませんでした。');
    }

    res.render('detail', { sweet });
});

// 存在しないページ
app.use((req, res) => {
    res.status(404).send('ページが見つかりませんでした。');
});

// サーバー起動
app.listen(PORT, () => {
    console.log(`アプリが起動しました: http://localhost:${PORT}`);
});
