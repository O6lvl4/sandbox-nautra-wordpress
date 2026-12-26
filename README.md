# WordPress on Nautra

公式イメージの WordPress を `php:8.4-cli-alpine` で動かし、MySQL の代わりに SQLite につないだものを、Wasm 用に作り直さず、Linux のイメージのままブラウザの中で動かします。サーバーはありません。

できること：`demo` / `demo` でログイン、記事を書いて公開。データはタブの中だけにあり、再読み込みで最初に戻ります。

## 仕組み

1. ページが arm64 Linux のイメージを静的ファイルとして読み込む
2. Web Worker の中の [Nautra](https://github.com/nautrahq/nautra) がイメージを起動し、arm64 の命令を WebAssembly に変換しながら動かす
3. `/sandbox-nautra-wordpress/app/` への要求を Service Worker が受け取り、イメージの中のサーバーに HTTP で届ける

WebAssembly の JSPI が必要です。パソコンの新しい Chrome か Edge で開いてください。

## 動かす

Node.js 24.19 以上と Docker が必要です。

```sh
npm install
npm run image   # Linux イメージを作り、public/image/ に置く
npm run build
npm run preview -- --port 4173
npm test        # 別の端末で。ブラウザで一通り操作する
```

## 構成

- `image/`：`wp-config.php` とインストールの手順
- `image/Dockerfile`：動かすイメージ
- `engine/`：ブラウザ用の Nautra 0.9.1（Apache-2.0）。変えたところは `engine/README.md`
- `web/`、`public/sw.js`：起動の画面と、要求の受け渡し
- `site.config.js`、`page.json`：起動の画面に出す内容

ロゴは各プロジェクトのもので、使っているものを示すために載せています。Nautra のロゴは Aid-On の商標です。WordPress 公式のプロジェクトではありません。
