
import { Router } from "express";

import { demoAuth } from "../middleware/demoAuth.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

import {
  testGemini,
  analyzeEmployeePerformance,
} from "../controllers/ai.controller.js";

const router = Router();

// Every AI route requires a valid demo identity
router.use(demoAuth);

// Test Groq connection (manager only)
router.get(
  "/test",
  authorizeRoles("manager"),
  testGemini
);

// Analyze employee performance (manager only)
router.get(
  "/analyze/:employeeId",
  authorizeRoles("manager"),
  analyzeEmployeePerformance
);

export { router as aiRoutes };
