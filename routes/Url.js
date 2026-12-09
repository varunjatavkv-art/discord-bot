import { Router } from "express";
import Url from "../models/Url.js";
import { createShortUrl } from "../services/urlService.js";
import { BASE_URL } from "../index.js";

const route = Router();
// let PORT = PORT || 8000;
// let BASE_URL = BASE_URL || `http://localhost:${PORT}`;

route.post("/shorten", async (req, res) => {
  const { url } = req.body;
  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    const { shortId, shortUrl } = await createShortUrl(url, BASE_URL);
    return res.status(201).json({ shortId, shortUrl });
  } catch {
    return res.status(400).json({ error: "Invalid URL" });
  }
});

route.get("/:shortId", async (req, res) => {
  const { shortId } = req.params;

  const entry = await Url.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
    { returnDocument: "after" },
  );

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  return res.redirect(entry.redirectURL);
});

export { route as urlRouter };
