import { Client, GatewayIntentBits } from "discord.js";
import { createShortUrl } from "./services/urlService.js";

export const discordConnection = (port, base_url, client_token) => {
  const PORT = port || 8000;
  const BASE_URL = base_url || `http://localhost:${PORT}`;

  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMessages,
      GatewayIntentBits.MessageContent,
    ],
  });

  client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    const content = message.content.trim();
    if (!content.toLowerCase().startsWith("create ")) return;

    const rawUrl = content.slice("create ".length).trim();
    if (!rawUrl) {
      return message.reply(
        "Please provide a URL: `create https://example.com`",
      );
    }

    try {
      const { shortUrl } = await createShortUrl(rawUrl, BASE_URL);
      return message.reply({
        content: `Short URL created: ${shortUrl}`,
      });
    } catch {
      return message.reply(
        "Invalid URL. Please send a valid `http://` or `https://` link.",
      );
    }
  });

  client.on("interactionCreate", async (interaction) => {
    if (!interaction.isRepliable()) return;
    await interaction.reply("pong");
  });

  client.login(client_token);
};
