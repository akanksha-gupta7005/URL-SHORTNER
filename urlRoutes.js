import express from "express";

import {
  shortenUrl,
  redirectUrl,
  getUserUrls
} from "./urlController.js";

const router = express.Router();

router.post("/shorten", shortenUrl);

router.get("/url/:code", redirectUrl);

router.get("/myurls/:email", getUserUrls);

export default router;