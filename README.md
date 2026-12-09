# Discord URL Shortener Bot

A Discord bot paired with an Express API that shortens URLs. Send `create <url>` in a Discord channel and the bot replies with a short link. Opening the short link redirects to the original URL and records the visit.

## Features

- Shorten URLs from Discord (`create https://example.com`) or through a REST API
- 8-character unique IDs generated with `nanoid`
- Redirects short links to the original URL
- Logs a timestamp for each visit (`visitHistory`)
- Accepts only `http` and `https` URLs
- MongoDB storage through Mongoose

## Tech Stack

- Node.js (ES modules)
- [discord.js](https://discord.js.org/) v14
- Express 5
- MongoDB + Mongoose
- nanoid, dotenv, nodemon

## Project Structure

```
.
├── index.js              # Entry point: Express server, DB connection, Discord bot start
├── discord-client.js     # Discord client and message/interaction handlers
├── command.js            # One-off script that registers slash commands
├── db/
│   └── db_connect.js     # MongoDB connection helper
├── models/
│   └── Url.js            # Mongoose schema for short URLs
├── routes/
│   └── Url.js            # Express routes (/api/shorten, /api/:shortId)
└── services/
    └── urlService.js     # Shared URL validation and creation logic
```

## Prerequisites

- Node.js 18 or later
- A running MongoDB instance (local or Atlas)
- A Discord application and bot from the [Discord Developer Portal](https://discord.com/developers/applications)
  - Enable the **Message Content Intent** under Bot → Privileged Gateway Intents
  - Invite the bot to your server with the `bot` and `applications.commands` scopes

## Setup

1. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/varunjatavkv-art/discord-bot.git
   cd discord-bot
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   CLIENT_TOKEN=your_discord_bot_token
   CLIENT_ID=your_discord_application_id
   PORT=8000
   MONGO_URI=mongodb://127.0.0.1:27017/discord-bot
   BASE_URL=http://localhost:8000
   ```

   | Variable       | Description                                                          |
   | -------------- | -------------------------------------------------------------------- |
   | `CLIENT_TOKEN` | Discord bot token                                                    |
   | `CLIENT_ID`    | Discord application ID (used to register slash commands)             |
   | `PORT`         | Port the Express server listens on                                   |
   | `MONGO_URI`    | MongoDB connection string                                            |
   | `BASE_URL`     | Public base URL used to build short links, for example `https://sho.rt` |

3. (Optional) Register the slash commands:

   ```bash
   node command.js
   ```

4. Start the app:

   ```bash
   npm start
   ```

   This runs `nodemon index.js`, which starts the API server and logs the bot in to Discord.

## Usage

### Discord

In any channel the bot can read, send:

```
create https://example.com/some/long/path
```

The bot replies with:

```
Short URL created: http://localhost:8000/api/Ab3dE_9x
```

If the URL is missing or invalid, the bot replies with an error message.

> The `/create` slash command is registered by `command.js`, but the interaction handler currently replies only with `pong`. The working flow is the `create <url>` text message.

### REST API

All routes are mounted under `/api`.

#### `POST /api/shorten`

Creates a short URL.

```bash
curl -X POST http://localhost:8000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

Response `201 Created`:

```json
{
  "shortId": "Ab3dE_9x",
  "shortUrl": "http://localhost:8000/api/Ab3dE_9x"
}
```

Errors: `400` if `url` is missing or is not a valid `http`/`https` URL.

#### `GET /api/:shortId`

Redirects to the original URL and appends a timestamp to `visitHistory`.

Errors: `404` if the short ID does not exist.

## Data Model

`Url` (collection `urls`):

| Field          | Type                    | Notes                                  |
| -------------- | ----------------------- | -------------------------------------- |
| `shortId`      | String                  | Required, unique                       |
| `redirectURL`  | String                  | Required, the original URL             |
| `visitHistory` | `[{ timestamp: Number }]` | One entry per visit (epoch ms)         |
| `createdAt` / `updatedAt` | Date         | Added automatically by Mongoose        |

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm start`     | Run `index.js` with nodemon          |
| `node command.js` | Register Discord slash commands    |

## Security Notes

- Keep `.env` out of version control (it is already in `.gitignore`). Never commit your bot token.
- Only `http` and `https` URLs are accepted, which blocks `javascript:` and similar schemes.

## License

ISC
