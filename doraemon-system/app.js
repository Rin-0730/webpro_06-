"use strict";

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// ひみつ道具のデータ
let tools = [
    {
        id: 1,
        name: "どこでもドア",
        description: "好きな場所へ移動できる道具",
        usage: "ドアを開けて行きたい場所を思い浮かべ、その先へ進む。"
    },
    {
        id: 2,
        name: "ビッグライト",
        description: "物を大きくする道具",
        usage: "大きくしたい物に光を当てる。"
    },
    {
        id: 3,
        name: "アンキパン",
        description: "文字を写して食べると覚えられる道具",
        usage: "覚えたい文章にアンキパンを押し当てて文字を写し取り、それを食べる。"
    },
    {
        id: 4,
        name: "ほんやくコンニャク",
        description: "言葉を翻訳する道具",
        usage: "ほんやくコンニャクを食べると、異なる言語を話す相手の言葉を理解できるようになる。"
    },
    {
        id: 5,
        name: "タイムマシン",
        description: "時間を移動する乗り物",
        usage: "タイムマシンに乗り、行きたい時代を設定して過去や未来へ移動する。"
    },
    {
        id: 6,
        name: "グルメテーブルかけ",
        description: "食べたい料理を出す道具",
        usage: "テーブルかけに食べたい料理を注文すると、その料理が出てくる。"
    },
    {
        id: 7,
        name: "分身ハンマー",
        description: "自分の分身を作る道具",
        usage: "ハンマーを使って自分の分身を作り、それぞれ別々に行動する。"
    },
    {
        id: 8,
        name: "取り寄せバッグ",
        description: "離れた場所にある物を取り寄せる道具",
        usage: "バッグに手を入れ、取り寄せたい物を思い浮かべて取り出す。"
    },
    {
        id: 9,
        name: "未来小切手帳",
        description: "未来に関係するお金の道具",
        usage: "小切手に必要事項を記入して、未来のお金を使う。"
    },
    {
        id: 10,
        name: "独裁スイッチ",
        description: "物語に登場する特殊な道具",
        usage: "スイッチを押すことで、気に入らない相手を世界から消すことができるという道具。"
    }
];

// 基本設定
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// IDから道具を探す共通処理
function findTool(id) {
    return tools.find(tool => tool.id === Number(id));
}

// 一覧表示
app.get('/', (req, res) => {
    res.render('index', { tools });
});

// 新規登録画面
app.get('/tools/create', (req, res) => {
    res.render('new');
});

// 新規登録処理
app.post('/tools', (req, res) => {
    const { name, description, usage } = req.body;

    if (!name || !description || !usage) {
        return res.status(400).send('すべての項目を入力してください');
    }

    const newTool = {
        id: tools.length
            ? Math.max(...tools.map(tool => tool.id)) + 1
            : 1,
        name,
        description,
        usage
    };

    tools.push(newTool);
    res.redirect(`/tools/${newTool.id}`);
});

// 編集画面
app.get('/tools/:id/edit', (req, res) => {
    const tool = findTool(req.params.id);

    if (!tool) {
        return res.status(404).send('道具が見つかりません');
    }

    res.render('edit', { tool });
});

// 更新処理
app.post('/tools/:id/update', (req, res) => {
    const tool = findTool(req.params.id);

    if (!tool) {
        return res.status(404).send('道具が見つかりません');
    }

    const { name, description, usage } = req.body;

    if (!name || !description || !usage) {
        return res.status(400).send('すべての項目を入力してください');
    }

    tool.name = name;
    tool.description = description;
    tool.usage = usage;

    res.redirect(`/tools/${tool.id}`);
});

// 削除処理
app.post('/tools/:id/delete', (req, res) => {
    const id = Number(req.params.id);
    const index = tools.findIndex(tool => tool.id === id);

    if (index === -1) {
        return res.status(404).send('道具が見つかりません');
    }

    tools.splice(index, 1);
    res.redirect('/');
});

// 詳細表示
app.get('/tools/:id', (req, res) => {
    const tool = findTool(req.params.id);

    if (!tool) {
        return res.status(404).send('道具が見つかりません');
    }

    res.render('detail', { tool });
});

// 存在しないページ
app.use((req, res) => {
    res.status(404).send('ページが見つかりません');
});

// サーバー起動
app.listen(PORT, () => {
    console.log(`サーバーを起動しました：http://localhost:${PORT}`);
});
