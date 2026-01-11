import { createBot } from "@discordeno/bot";
import { Cron } from "@croner";

const bot = createBot({
  token: Deno.env.get("BOT_TOKEN")!,
  desiredProperties: {
    user: {
      id: true,
    },
  },
  events: {
    ready: ({ shardId, user }) => console.log(`Shard ${shardId} ready, user id: ${user.id}`),
  },
});

await bot.start();

const channelId = Deno.env.get("CHANNEL_ID");
if (!channelId) {
  throw new Error("CHANNEL_ID is not set in environment variables.");
}

new Cron("0 12 1 * *", { timezone: "Asia/Tokyo" }, async () => {
  await bot.helpers.sendMessage(channelId, { content: "月初の定期メッセージです。" });
});
