import express from "express";
import {
  sendDrawResultEmail,
  sendSystemUpdateEmail,
  sendWinnerEmail,
} from "../services/emailService.js";

const router = express.Router();

router.post("/system-update", async (req, res, next) => {
  try {
    const { userEmail, userName, message } = req.body;
    if (!userEmail || !message) {
      return res.status(400).json({ error: "userEmail and message are required." });
    }

    const result = await sendSystemUpdateEmail(userEmail, message, userName);
    if (!result.success) return res.status(500).json(result);

    return res.status(200).json(result);
  } catch (error) {
    return next(error);
  }
});

router.post("/draw-result", async (req, res, next) => {
  try {
    const { userEmail, userName, result } = req.body;
    if (!userEmail || !result) {
      return res.status(400).json({ error: "userEmail and result are required." });
    }

    const response = await sendDrawResultEmail(userEmail, result, userName);
    if (!response.success) return res.status(500).json(response);

    return res.status(200).json(response);
  } catch (error) {
    return next(error);
  }
});

router.post("/winner-alert", async (req, res, next) => {
  try {
    const { userEmail, userName, prizeDetails } = req.body;
    if (!userEmail || !prizeDetails) {
      return res.status(400).json({ error: "userEmail and prizeDetails are required." });
    }

    const response = await sendWinnerEmail(userEmail, prizeDetails, userName);
    if (!response.success) return res.status(500).json(response);

    return res.status(200).json(response);
  } catch (error) {
    return next(error);
  }
});

export default router;
