
import { Router } from "express";

import { demoAuth } from "../middleware/demoAuth.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

import { getEmployees } from "../controllers/manager.controller.js";

const router = Router();

// All routes below require a valid demo identity
router.use(demoAuth);

// Only managers can access the employee directory
router.get(
  "/employees",
  authorizeRoles("manager"),
  getEmployees
);

export { router as managerRoutes };
