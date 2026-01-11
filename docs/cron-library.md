# Denoで使えるcron系ライブラリ（Croner）まとめ

このドキュメントは、Denoで利用可能なcron系ライブラリとして **Croner** を紹介し、月1実行の例をまとめたものです。

## ライブラリ概要

- 名前: **Croner**
- 特徴: cron式でのスケジュール実行ができる。Deno/Node/Bun/Browserで動作。
- 公式: https://github.com/hexagon/croner

## Denoでのimport

```ts
// deno.land/x から
import { Cron } from "https://deno.land/x/croner@9.1.0/dist/croner.js";

// または jsr から
import { Cron } from "jsr:@hexagon/croner@9.1.0";
```

## 月1実行の例

### 1日00:00に実行

```ts
import { Cron } from "jsr:@hexagon/croner@9.1.0";

new Cron("0 0 1 * *", () => {
  console.log("月初の処理を実行");
});
```

### ニックネームで月1実行

```ts
import { Cron } from "jsr:@hexagon/croner@9.1.0";

new Cron("@monthly", () => {
  console.log("月1回の処理を実行");
});
```

## タイムゾーン指定（JSTの月初12:00）

```ts
import { Cron } from "jsr:@hexagon/croner@9.1.0";

new Cron("0 12 1 * *", { timezone: "Asia/Tokyo" }, () => {
  console.log("JSTの月初12時に実行");
});
```

## 主要オプション（抜粋）

- `timezone`: タイムゾーン（例: `Asia/Tokyo`）
- `startAt`: ISO 8601の開始時刻
- `stopAt`: ISO 8601の終了時刻
- `interval`: 連続実行の最低間隔（秒）
- `catch`: エラー捕捉（trueで無視、関数でハンドリング）
- `protect`: 実行重複の抑止

## 参照元

- Croner README: https://github.com/hexagon/croner/blob/master/README.md
- Croner Configuration: https://github.com/hexagon/croner/blob/master/docs/src/usage/configuration.md
