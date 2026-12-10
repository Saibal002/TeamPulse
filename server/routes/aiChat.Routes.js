import { Router } from "express";
import { demoAuth } from "../middleware/demoAuth.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";
import { chatWithTeamPulseAI } from "../controllers/aiChat.controller.js";

const router = Router();

router.use(demoAuth);
router.use(authorizeRoles("manager"));

router.post("/", chatWithTeamPulseAI);

export { router as aiChatRoutes };