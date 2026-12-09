import Url from "../models/Url.js";
import { nanoid } from "nanoid";

export async function createShortUrl(rawUrl, baseUrl) {
  const parsed = new URL(rawUrl.trim());
  if (!["http:", "https:"].includes(parsed.protocol)) {
    throw new Error("Only http and https URLs are allowed");
  }

  const shortId = nanoid(8);
  await Url.create({
    shortId,
    redirectURL: parsed.toString(),
    visitHistory: [],
  });

  return {
    shortId,
    shortUrl: `${baseUrl}/api/${shortId}`,
  };
}
