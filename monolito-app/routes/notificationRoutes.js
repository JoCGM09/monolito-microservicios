import express from "express";
import { getNotifications } from "../controllers/notificationController.js";
import { authMiddleware } from "../utils/auth.js";

const router = express.Router();

router.get("/notifications", authMiddleware, getNotifications);

export default router;
