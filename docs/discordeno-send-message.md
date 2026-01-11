# Discordenoでメッセージ送信する方法（Deno）

このドキュメントは、Discordenoの公式ドキュメントにある「メッセージ送信」の内容を日本語で要約したものです。

## 送信の基本

- 送信は `bot.helpers.sendMessage(channelId, options)` を使う
- `channelId` は送信先チャンネルのID（文字列）
- `options` に `content` を渡すと通常のテキストメッセージになる

### 最小例

```ts
const message = await bot.helpers.sendMessage(channel.id, {
  content: "Hello world. This is test message from Discordeno.",
})
```

## 反応型の送信（例）

- `messageCreate` イベントで受信したメッセージに反応して送る
- 受信内容を扱うには `Intents.GuildMessages` と `Intents.MessageContent` が必要

```ts
import { createBot, Intents } from "@discordeno/bot";

const bot = createBot({
  token: Deno.env.get("BOT_TOKEN")!,
  intents: Intents.Guilds | Intents.GuildMessages | Intents.MessageContent,
  events: {
    messageCreate: async (message) => {
      if (message.author.bot) return;
      if (message.content === "!ping") {
        await bot.helpers.sendMessage(message.channelId, { content: "Pong!" });
      }
    },
  },
  desiredProperties: {
    message: { id: true, content: true, channelId: true, author: true },
  },
});

await bot.start();
```

## 添付ファイル付きの送信

- `files` 配列に `{ name, blob }` を渡す
- 画像の埋め込みなどは `attachment://` を使う

```ts
await bot.helpers.sendMessage("CHANNEL_ID", {
  content: "Check out this image!",
  files: [
    {
      name: "image.png",
      blob: new Blob([fileData], { type: "image/png" }),
    },
  ],
});
```

## 権限・設定の注意点

- Bot側の権限: 「Send Messages」が必須（添付なら「Attach Files」も必要）
- Message Content Intent はDiscord Developer Portalで有効化が必要

## 参照元

- Discordeno公式ドキュメント
  - https://github.com/discordeno/discordeno/blob/main/website/docs/getting-started.md
  - https://context7.com/discordeno/discordeno/llms.txt
