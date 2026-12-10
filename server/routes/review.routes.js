
import { Router } from "express";

import { demoAuth } from "../middleware/demoAuth.js";
import { authorizeRoles } from "../middleware/authorizeRoles.js";

import {
  createReview,
  getEmployeeReviews,
  getAllReviews,
} from "../controllers/review.controller.js";

const router = Router();

// Every review route requires a demo identity
router.use(demoAuth);

// Manager: submit a review
router.post(
  "/",
  authorizeRoles("manager"),
  createReview
);

// Employee: own history; manager: employee history
router.get(
  "/employee/:employeeId",
  authorizeRoles("manager", "employee"),
  getEmployeeReviews
);

// Manager: retrieve all reviews
router.get(
  "/",
  authorizeRoles("manager"),
  getAllReviews
);

export { router as reviewRoutes };
