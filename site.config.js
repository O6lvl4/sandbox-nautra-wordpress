import alpine from 'simple-icons/icons/alpinelinux.svg?raw';
import php from 'simple-icons/icons/php.svg?raw';
import sqlite from 'simple-icons/icons/sqlite.svg?raw';
import wordpress from 'simple-icons/icons/wordpress.svg?raw';
import { icon } from './logos/icon.js';
import nautra from './logos/nautra.svg?url';

export default {
  id: 'sandbox-nautra-wordpress',
  name: 'WordPress',
  opens: '/',
  port: 8000,
  memoryMiB: 512,
  // What comes up in turn: how many pieces of arm64 code Nautra has translated by then (measured,
  // for the picture only), and what the server prints when it has.
  steps: [
    { part: 'php', count: 1105, until: 'Development Server', say: { en: 'Starting PHP', ja: 'PHP を起動しています', zh: '正在启动 PHP' } },
    { part: 'wordpress', count: 9850, say: { en: 'WordPress is making the first page', ja: 'WordPress が最初のページを作っています', zh: 'WordPress 正在生成首页' } }
  ],
  parts: [
    { id: 'screen', name: { en: 'Screen', ja: '画面', zh: '画面' }, about: { en: 'Clicks and forms reach WordPress', ja: 'クリックもフォームも WordPress に届く', zh: '点击和表单都会送达 WordPress' }, colors: ['#ffffff', '#d5d0e2', '#c1bbd2'] },
    { id: 'wordpress', name: 'WordPress + SQLite', about: { en: 'Posts are kept in an SQLite file', ja: '記事は SQLite のファイルに保存', zh: '文章保存在 SQLite 文件中' }, logos: [[icon(wordpress, '#21759B'), 8, 26, 48], [icon(sqlite, '#003B57'), 60, 32, 36]], colors: ['#e6f1f6', '#2b87b0', '#1c617f'] },
    { id: 'php', name: 'PHP 8.4', about: { en: 'The official image; answers over HTTP', ja: '公式イメージのまま。HTTP で応答', zh: '官方镜像，通过 HTTP 响应' }, logos: [[icon(php, '#5A62A0'), 20, 20, 60]], colors: ['#eeeff8', '#777bb4', '#5a5f95'] },
    { id: 'linux', name: 'Alpine Linux', about: { en: 'Its files for arm64', ja: 'arm64 用のファイル一式', zh: 'arm64 版的全部文件' }, logos: [[icon(alpine, '#0D597F'), 24, 24, 52]], colors: ['#e6f0f5', '#2a7299', '#0d597f'] },
    { id: 'nautra', name: 'Nautra', about: { en: 'Translates arm64 code to Wasm', ja: 'arm64 の命令を Wasm に変換', zh: '把 arm64 指令转换为 Wasm' }, logos: [[nautra, 21, 21, 58]], colors: ['#160f30', '#654ff0', '#3c1aa6'] }
  ]
};
