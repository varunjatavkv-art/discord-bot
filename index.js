import { Client, GatewayIntentBits } from "discord.js";
import { db_connect } from "./db/db_connect.js";
import express from "express";
import { urlRouter } from "./routes/Url.js";

import { config } from "dotenv";

config();
const PORT = process.env.PORT;
app.use(express.json());
app.use("/short-url", urlRouter);

db_connect("send mongodb uri");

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

app.listen(PORT, () => {
  console.log(`server is up and running on PORT: ${PORT}`);
});
