# WordPress on Nautra

[English](README.md) | 日本語 | [中文](README.zh.md)

**試す：https://o6lvl4.github.io/sandbox-nautra-wordpress/**（パソコンの新しい Chrome か Edge で開いてください）

公式イメージの WordPress を `php:8.4-cli-alpine` で動かし、MySQL の代わりに SQLite につないだものです。Wasm 用に作り直さず、Linux のイメージのままブラウザのタブの中で動きます。サーバーはありません。

できること：`demo` / `demo` でログイン、記事を書いて公開。データはタブの中だけにあり、再読み込みで最初に戻ります。

## 仕組み

1. ページが arm64 Linux のイメージを静的ファイルとして読み込む
2. Web Worker の中の [Nautra](https://github.com/nautrahq/nautra) がイメージを起動し、arm64 の命令を WebAssembly に変換しながら動かす
3. `/sandbox-nautra-wordpress/app/` への要求を Service Worker が受け取り、イメージの中のサーバーに HTTP で届ける

WebAssembly の JSPI という機能が必要です。

## 手元で動かす

Node.js 24.19 以上と Docker が必要です。

```sh
npm install
npm run image   # Linux イメージを作り、public/image/ に置く
npm run build
npm run preview -- --port 4173
npm test        # 別の端末で。ブラウザで一通り操作する
```

## 構成

- `image/`：`wp-config.php`、インストールの手順、ページの中で動かすための設定
- `image/Dockerfile`：動かすイメージ
- `engine/`：ブラウザ用の Nautra 0.9.1（Apache-2.0）。変えたところは `engine/README.md`
- `web/`、`public/sw.js`：アプリのまわりの画面と、要求の受け渡し
- `site.config.js`、`page.json`：その画面に出す内容

ロゴは各プロジェクトのもので、使っているものを示すために載せています。Nautra のロゴは Aid-On の商標です。WordPress 公式のプロジェクトではありません。
