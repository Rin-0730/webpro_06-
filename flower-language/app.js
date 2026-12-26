"use strict";

const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3002;

const DATA_FILE = path.join(__dirname, 'data', 'flowers.json');
let flowers = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// 花をIDで検索する
function findFlower(id) {
    return flowers.find(flower => flower.id === Number(id));
}

// 一覧表示
app.get('/', (req, res) => {
    res.render('index', { flowers });
});

// 新規登録画面
app.get('/flowers/create', (req, res) => {
    res.render('new');
});

// 新規登録処理
app.post('/flowers', (req, res) => {
    const { name, image, language, floweringMonths, description } = req.body;

    if (!name || !language) {
        return res.status(400).send('花の名前と花言葉を入力してください。');
    }

    const newFlower = {
        id: flowers.length > 0
            ? Math.max(...flowers.map(flower => flower.id)) + 1
            : 1,
        name,
        image,
        language,
        floweringMonths,
        description
    };

    flowers.push(newFlower);
    res.redirect(`/flowers/${newFlower.id}`);
});

// 編集画面
app.get('/flowers/:id/edit', (req, res) => {
    const flower = findFlower(req.params.id);

    if (!flower) {
        return res.status(404).send('花が見つかりません。');
    }

    res.render('edit', { flower });
});

// 編集処理
app.post('/flowers/:id/update', (req, res) => {
    const flower = findFlower(req.params.id);

    if (!flower) {
        return res.status(404).send('花が見つかりません。');
    }

    const { name, image, language, floweringMonths, description } = req.body;

    if (!name || !language) {
        return res.status(400).send('花の名前と花言葉を入力してください。');
    }

    flower.name = name;
    flower.image = image;
    flower.language = language;
    flower.floweringMonths = floweringMonths;
    flower.description = description;

    res.redirect(`/flowers/${flower.id}`);
});

// 削除処理
app.post('/flowers/:id/delete', (req, res) => {
    const index = flowers.findIndex(
        flower => flower.id === Number(req.params.id)
    );

    if (index === -1) {
        return res.status(404).send('花が見つかりません。');
    }

    flowers.splice(index, 1);
    res.redirect('/');
});

// 詳細表示
app.get('/flowers/:id', (req, res) => {
    const flower = findFlower(req.params.id);

    if (!flower) {
        return res.status(404).send('花が見つかりません。');
    }

    res.render('detail', { flower });
});

// 存在しないページ
app.use((req, res) => {
    res.status(404).send('ページが見つかりません。');
});

app.listen(PORT, () => {
    console.log(`花言葉図鑑を起動しました：http://localhost:${PORT}`);
});
