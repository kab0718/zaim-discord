import { createBot } from "@discordeno/bot";

const bot = createBot({
  token: Deno.env.get('BOT_TOKEN')!,
  desiredProperties: {
    user: {
      id: true,
    },
  },
  events: {
    ready: ({ shardId, user }) => console.log(`Shard ${shardId} ready, user id: ${user.id}`),
  },
})

await bot.start()
