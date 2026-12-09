import { db_connect } from "./db/db_connect.js";
import express, { urlencoded } from "express";
import { urlRouter } from "./routes/Url.js";

import { config } from "dotenv";
import { discordConnection } from "./discord-client.js";

config();
const app = express();
export const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;
const CLIENT_TOKEN = process.env.CLIENT_TOKEN;
export const BASE_URL = process.env.BASE_URL;

app.use(express.json());
app.use(urlencoded({ extended: true }));
app.use("/api", urlRouter);

db_connect(MONGO_URI);

discordConnection(PORT, BASE_URL, CLIENT_TOKEN);
app.listen(PORT, () => {
  console.log(`server is up and running on PORT: ${PORT}`);
});
