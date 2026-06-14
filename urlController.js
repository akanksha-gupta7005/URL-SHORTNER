import { nanoid } from "nanoid";
import Url from "./Url.js";

export async function getUserUrls(req, res) {
  const { email } = req.params;

  const urls = await Url.find({ email });

  res.json(urls);
}

export async function shortenUrl(req, res) {
  const { longUrl, email } = req.body;

  const existingUrl = await Url.findOne({
    longUrl,
    email,
  });

  if (existingUrl) {
    return res.status(200).json({
      shortUrl: `${req.protocol}://${req.get("host")}/url/${existingUrl.shortCode}`,
    });
  }

  const shortCode = nanoid(6);

  const url = new Url({
    shortCode,
    longUrl,
    email,
  });

  await url.save();

  res.status(201).json({
    shortUrl: `${req.protocol}://${req.get("host")}/url/${shortCode}`,
  });
}

export async function redirectUrl(req, res) {
  const { code } = req.params;

  const doc = await Url.findOne({
    shortCode: code,
  });

  if (!doc) {
    return res.status(404).json({
      msg: "Not Found",
    });
  }

  res.redirect(doc.longUrl);
}