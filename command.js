import { REST, Routes } from "discord.js";
import { config } from "dotenv";
config();

const commands = [
  {
    name: "create",
    description: "Create a new short url",
  },
];

const rest = new REST({ version: "10" }).setToken(process.env.CLIENT_TOKEN);

try {
  console.log("Started refreshing application (/) commands.");

  await rest.put(Routes.applicationCommands(process.env.CLIENT_ID), {
    body: commands,
  });

  console.log("Successfully reloaded application (/) commands.");
} catch (error) {
  console.error(error);
}
