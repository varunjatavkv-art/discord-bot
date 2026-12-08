import { Router } from "express";
import { config } from "dotenv";
import Url from "../models/Url.js";

config();
const PORT = process.env.PORT;
// Route 1: Generate a new short URL

const route = Router();

route.post("/shorten", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  const shortId = nanoid(8); // Generates an 8-character ID
  await Url.create({
    shortId,
    redirectURL: url,
    visitHistory: [],
  });

  return res.status(201).json({
    shortUrl: `http://localhost:${PORT}/${shortId}`,
  });
});

// Route 2: Redirect short URL to original URL
route.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;

  const entry = await Url.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
  );

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.redirect(entry.redirectURL);
});

export { route as urlRouter };
