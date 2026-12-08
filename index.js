import { Client, GatewayIntentBits } from "discord.js";
import { config } from "dotenv";
config();
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on("messageCreate", (message) => {
  if (message.author.bot) return;
  if (message.content.startsWith("create")) {
    const url = message.content.split("create")[1];
    return message.reply({
      content: "Generating Short ID for " + url,
    });
  }
  message.reply({ content: "Hii from " + message.author.username });
});

client.on("interactionCreate", (interaction) => {
  interaction.reply("pong");
});
client.login(process.env.CLIENT_TOKEN);
